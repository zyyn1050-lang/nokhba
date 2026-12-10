import React, { useState } from 'react';
import { STAGES, YEMEN_SCHOOLS } from '../data/curriculum';
import { registerAccount, loginAccount, requestPasswordReset, setNewPassword } from '../services/authService';

export default function AuthModal({ onClose, initialMode = 'register' }) {
  const [mode, setMode] = useState(initialMode); // register | login | forgot | newpass
  const [busy, setBusy] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [birthYear, setBirthYear] = useState('2011');
  const [country, setCountry] = useState('اليمن');
  const [grade, setGrade] = useState('الصف التاسع الأساسي');
  const [schoolName, setSchoolName] = useState(YEMEN_SCHOOLS[0]);
  const [manualSchool, setManualSchool] = useState(false);
  const [difficultSubject, setDifficultSubject] = useState('الرياضيات');
  const [favoriteSubject, setFavoriteSubject] = useState('العلوم والفيزياء والكيمياء');
  const [learningStyle, setLearningStyle] = useState('الأمثلة والخطوات');
  const [currentLevel, setCurrentLevel] = useState('متوسط');
  const [targetGrade, setTargetGrade] = useState('امتياز (95%+)');
  const [notice, setNotice] = useState('');

  const allGrades = STAGES.flatMap((s) => s.grades);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setNotice('');
    if ((mode === 'register' || mode === 'newpass') && password.length < 8) {
      setNotice('يرجى اختيار كلمة مرور من 8 أحرف على الأقل.');
      return;
    }
    setBusy(true);
    let result;
    try {
      if (mode === 'login') {
        result = await loginAccount(email, password);
      } else if (mode === 'forgot') {
        result = await requestPasswordReset(email);
      } else if (mode === 'newpass') {
        result = await setNewPassword(password);
      } else {
        result = await registerAccount({
          firstName, lastName, email, password, birthYear, country, grade, schoolName,
          difficultSubject, favoriteSubject, learningStyle, currentLevel, targetGrade
        });
      }
    } catch {
      result = { ok: false, message: 'حدث خطأ غير متوقع. حاول مرة أخرى.' };
    }
    setBusy(false);
    setNotice(result.message);
    // عند نجاح الدخول أو التسجيل بجلسة، يحدّث App بيانات المستخدم تلقائياً عبر مراقب الجلسة
    if (result.ok && !result.needsConfirmation && (mode === 'login' || mode === 'register' || mode === 'newpass')) {
      setTimeout(onClose, 1500);
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(17, 24, 39, 0.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        zIndex: 100
      }}
    >
      <div className="card" style={{ maxWidth: '580px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h2 className="section-title" style={{ margin: 0 }}>
            {mode === 'register' && 'إنشاء حساب مجاني في NOKHBA'}
            {mode === 'login' && 'تسجيل الدخول إلى NOKHBA'}
            {mode === 'forgot' && 'استعادة كلمة المرور'}
            {mode === 'newpass' && 'تعيين كلمة مرور جديدة'}
          </h2>
          <button type="button" className="btn-secondary" onClick={onClose}>إغلاق</button>
        </div>

        {mode !== 'newpass' && (<div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <button type="button" className={mode === 'register' ? 'btn-primary' : 'btn-secondary'} onClick={() => setMode('register')}>
            حساب جديد
          </button>
          <button type="button" className={mode === 'login' ? 'btn-primary' : 'btn-secondary'} onClick={() => setMode('login')}>
            تسجيل الدخول
          </button>
          <button type="button" className={mode === 'forgot' ? 'btn-primary' : 'btn-secondary'} onClick={() => setMode('forgot')}>
            نسيت كلمة المرور
          </button>
        </div>)}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }}>
          {mode === 'register' && (
            <>
              <div className="grid-2">
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 700 }}>الاسم الأول *</label>
                  <input className="input-field" required value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="مثال: ريم" />
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 700 }}>اسم العائلة *</label>
                  <input className="input-field" required value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="مثال: الهمداني" />
                </div>
              </div>

              <div className="grid-2">
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 700 }}>سنة الميلاد (للتحقق من الأهلية) *</label>
                  <input className="input-field" type="number" min="1950" max="2023" required value={birthYear} onChange={(e) => setBirthYear(e.target.value)} />
                </div>
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 700 }}>الدولة *</label>
                  <input className="input-field" required value={country} onChange={(e) => setCountry(e.target.value)} />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: 700 }}>الصف الدراسي *</label>
                <select className="select-field" value={grade} onChange={(e) => setGrade(e.target.value)}>
                  {allGrades.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 700 }}>اسم المدرسة *</label>
                  <button type="button" className="btn-secondary" style={{ padding: '3px 8px', fontSize: '11px' }} onClick={() => setManualSchool(!manualSchool)}>
                    {manualSchool ? 'اختيار من القائمة' : 'كتابة اسم المدرسة يدوياً'}
                  </button>
                </div>
                {manualSchool ? (
                  <input className="input-field" required value={schoolName} onChange={(e) => setSchoolName(e.target.value)} placeholder="اكتب اسم مدرستك كاملاً..." />
                ) : (
                  <select className="select-field" value={schoolName} onChange={(e) => setSchoolName(e.target.value)}>
                    {YEMEN_SCHOOLS.map((sc) => <option key={sc} value={sc}>{sc}</option>)}
                  </select>
                )}
              </div>

              <div className="card" style={{ background: '#F8F7FC', padding: '14px' }}>
                <div style={{ fontSize: '13px', fontWeight: 800, color: '#5B21B6', marginBottom: '8px' }}>
                  الأسئلة التعريفية لبناء الخطة الدراسية الشخصية:
                </div>
                <div className="grid-2">
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 700 }}>مادة تجد فيها صعوبة</label>
                    <input className="input-field" value={difficultSubject} onChange={(e) => setDifficultSubject(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 700 }}>مادة تحبها</label>
                    <input className="input-field" value={favoriteSubject} onChange={(e) => setFavoriteSubject(e.target.value)} />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 700 }}>أسلوب التعلم المفضل</label>
                    <select className="select-field" value={learningStyle} onChange={(e) => setLearningStyle(e.target.value)}>
                      <option value="الأمثلة والخطوات">الأمثلة والخطوات</option>
                      <option value="بالصور والرسوم">بالصور والرسوم</option>
                      <option value="بالشرح المفصل">بالشرح المفصل</option>
                      <option value="بالصوت">بالصوت</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 700 }}>الدرجة الطموحة نهاية السنة</label>
                    <input className="input-field" value={targetGrade} onChange={(e) => setTargetGrade(e.target.value)} />
                  </div>
                </div>
              </div>
            </>
          )}

          {mode !== 'newpass' && (
          <div>
            <label style={{ fontSize: '13px', fontWeight: 700 }}>البريد الإلكتروني *</label>
            <input className="input-field" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
          </div>
          )}

          {mode !== 'forgot' && (
            <div>
              <label style={{ fontSize: '13px', fontWeight: 700 }}>كلمة المرور *</label>
              <input className="input-field" type="password" required minLength={mode === 'login' ? undefined : 8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
          )}

          {notice && <div className="status-banner">{notice}</div>}

          <button type="submit" className="btn-primary" disabled={busy}>
            {busy ? 'جارٍ التنفيذ...' : mode === 'register' ? 'إتمام التسجيل المجاني' : mode === 'login' ? 'دخول' : mode === 'newpass' ? 'حفظ كلمة المرور' : 'إرسال رابط الاستعادة'}
          </button>
        </form>
      </div>
    </div>
  );
}
