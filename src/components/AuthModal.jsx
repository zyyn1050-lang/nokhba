import React, { useState } from 'react';
import { STAGES, YEMEN_SCHOOLS } from '../data/curriculum';

export default function AuthModal({ onClose, onLoginSuccess }) {
  const [mode, setMode] = useState('register'); // register | login | forgot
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'login') {
      setNotice('تسجيل الدخول الحقيقي غير مفعّل بعد. هذه نسخة معاينة ولا توجد قاعدة مستخدمين أو خدمة مصادقة مرتبطة.');
      return;
    }
    if (mode === 'forgot') {
      setNotice('استعادة كلمة المرور غير متاحة حالياً؛ لم يتم ربط خدمة بريد أو مصادقة حقيقية.');
      return;
    }
    if (password.length < 8) {
      setNotice('يرجى اختيار كلمة مرور من 8 أحرف على الأقل. لن تُحفظ كلمة المرور في هذه النسخة التجريبية.');
      return;
    }
    const age = new Date().getFullYear() - Number(birthYear || 2012);
    const userObj = {
      firstName: firstName.trim() || 'طالب',
      lastName: lastName.trim() || 'نُخبة',
      displayName: `${firstName.trim() || 'طالب'} ${lastName.trim() || 'نُخبة'}`.trim(),
      email: email.trim() || 'student@nokhba.local',
      age,
      country,
      grade,
      schoolName: schoolName.trim() || 'مدرسة غير محددة',
      role: 'student',
      points: 180,
      level: 'مجتهد',
      verifiedEmail: true,
      preferences: {
        difficultSubject,
        favoriteSubject,
        learningStyle,
        currentLevel,
        targetGrade
      }
    };
    setNotice('تم إنشاء جلسة معاينة مؤقتة فقط. لم يتم إنشاء حساب دائم أو حفظ كلمة المرور؛ يلزم ربط المصادقة وقاعدة البيانات قبل الإطلاق.');
    onLoginSuccess(userObj);
    setTimeout(onClose, 1800);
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
          </h2>
          <button type="button" className="btn-secondary" onClick={onClose}>إغلاق</button>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <button type="button" className={mode === 'register' ? 'btn-primary' : 'btn-secondary'} onClick={() => setMode('register')}>
            حساب جديد
          </button>
          <button type="button" className={mode === 'login' ? 'btn-primary' : 'btn-secondary'} onClick={() => setMode('login')}>
            تسجيل الدخول
          </button>
          <button type="button" className={mode === 'forgot' ? 'btn-primary' : 'btn-secondary'} onClick={() => setMode('forgot')}>
            نسيت كلمة المرور
          </button>
        </div>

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

          <div>
            <label style={{ fontSize: '13px', fontWeight: 700 }}>البريد الإلكتروني *</label>
            <input className="input-field" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" />
          </div>

          {mode !== 'forgot' && (
            <div>
              <label style={{ fontSize: '13px', fontWeight: 700 }}>كلمة المرور *</label>
              <input className="input-field" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
          )}

          {notice && <div className="status-banner">{notice}</div>}

          <button type="submit" className="btn-primary">
            {mode === 'register' ? 'إتمام التسجيل المجاني' : mode === 'login' ? 'دخول' : 'إرسال رابط الاستعادة'}
          </button>
        </form>
      </div>
    </div>
  );
}
