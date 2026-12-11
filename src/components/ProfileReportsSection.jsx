import React, { useState } from 'react';
import { LEVELS_CONFIG } from '../data/curriculum';

export default function ProfileReportsSection({ user, onUpdateSchool, quizHistory }) {
  const [editingSchool, setEditingSchool] = useState(false);
  const [schoolInput, setSchoolInput] = useState(user?.schoolName || '');
  const [schoolNotice, setSchoolNotice] = useState('');
  const [savingSchool, setSavingSchool] = useState(false);

  const points = user?.points || 0;
  const currentLevel = [...LEVELS_CONFIG].reverse().find((l) => points >= l.minPoints)?.name || 'مبتدئ';

  const saveSchool = async () => {
    if (!schoolInput.trim() || !onUpdateSchool || savingSchool) return;
    setSavingSchool(true);
    const result = await onUpdateSchool(schoolInput.trim());
    setSavingSchool(false);
    setSchoolNotice(result?.message || 'تعذّر الحفظ.');
    if (result?.ok) setEditingSchool(false);
  };

  return (
    <div className="grid-2">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span className="badge">الملف الشخصي العام للطالب</span>
          <span className="badge badge-dark">المستوى: {currentLevel}</span>
        </div>
        <h2 style={{ fontSize: '20px', fontWeight: 800 }}>{user?.displayName || 'طالب نُخبة'}</h2>
        <p style={{ fontSize: '14px', color: '#4B5563', marginTop: '4px' }}>
          الصف الدراسي: <strong>{user?.grade || 'الصف التاسع الأساسي'}</strong>
        </p>
        <p style={{ fontSize: '14px', color: '#6D28D9', marginTop: '4px' }}>
          المدرسة: <strong>{user?.schoolName || 'مدارس النخبة النموذجية - صنعاء'}</strong>
        </p>

        {editingSchool ? (
          <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
            <input className="input-field" value={schoolInput} onChange={(e) => setSchoolInput(e.target.value)} />
            <button type="button" className="btn-primary" disabled={savingSchool} onClick={saveSchool}>{savingSchool ? 'جارٍ الحفظ...' : 'حفظ'}</button>
          </div>
        ) : (
          <button type="button" className="btn-secondary" style={{ marginTop: '10px' }} onClick={() => setEditingSchool(true)}>
            تعديل اسم المدرسة
          </button>
        )}

        {schoolNotice && <div className="status-banner" style={{ marginTop: '10px' }}>{schoolNotice}</div>}
        <div className="status-banner" style={{ marginTop: '14px' }}>
          حماية الخصوصية: لا يظهر العمر أو البريد الإلكتروني أو الموقع الجغرافي في الملف العام للزوار.
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <span className="badge">نقاط هذه الجلسة: {points}</span>
          <span className="badge">اختبارات هذه الجلسة: {quizHistory?.length || 0}</span>
          <span className="badge">الأوسمة المحفوظة: غير مفعّلة بعد</span>
        </div>
      </div>

      <div className="card">
        <h3 className="section-title">خطة الدراسة الشخصية والتقرير الأسبوعي</h3>
        <ul style={{ paddingRight: '18px', fontSize: '14px', display: 'grid', gap: '8px', marginTop: '10px' }}>
          <li><strong>المادة ذات الأولوية:</strong> {user?.preferences?.difficultSubject || 'الرياضيات'} (3 جلسات مراجعة أسبوعية).</li>
          <li><strong>أسلوب التعلم المفضل:</strong> {user?.preferences?.learningStyle || 'الأمثلة والخطوات'}.</li>
          <li><strong>الهدف السنوي:</strong> {user?.preferences?.targetGrade || 'امتياز (95%+)'}.</li>
          <li><strong>توصية الأسبوع القادم:</strong> حل اختبارين تفاعليين في المكتبة ومراجعة ملخصات الفصل الأول.</li>
        </ul>
      </div>
    </div>
  );
}
