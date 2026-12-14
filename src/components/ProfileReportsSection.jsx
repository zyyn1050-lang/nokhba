import React from 'react';
import { LEVELS_CONFIG } from '../data/curriculum';

export default function ProfileReportsSection({ user, onUpdateSchool, quizHistory }) {
  const points = Number.isFinite(Number(user?.points)) ? Number(user.points) : 0;
  const currentLevel = [...LEVELS_CONFIG].reverse().find((l) => points >= l.minPoints)?.name || 'مبتدئ';

  const saveSchool = () => {
    if (schoolInput.trim() && onUpdateSchool) {
      onUpdateSchool(schoolInput.trim());
    }
    setEditingSchool(false);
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
          الصف الدراسي: <strong>{user?.grade || 'غير محدد'}</strong>
        </p>
        <p style={{ fontSize: '14px', color: '#6D28D9', marginTop: '4px' }}>
          المدرسة: <strong>{user?.schoolName || 'غير محددة'}</strong>
        </p>



        <div className="status-banner" style={{ marginTop: '14px' }}>
          حماية الخصوصية: لا يظهر العمر أو البريد الإلكتروني أو الموقع الجغرافي في الملف العام للزوار.
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <span className="badge">النقاط: {points}</span>
          <span className="badge">نتائج الاختبارات في هذه الجلسة: {quizHistory?.length || 0}</span>
          <span className="badge">الأوسمة: لا توجد أوسمة موثقة بعد</span>
        </div>
      </div>

      <div className="card">
        <h3 className="section-title">خطة الدراسة الشخصية والتقرير الأسبوعي</h3>
        <ul style={{ paddingRight: '18px', fontSize: '14px', display: 'grid', gap: '8px', marginTop: '10px' }}>
          <li><strong>المادة ذات الأولوية:</strong> {user?.preferences?.difficultSubject || 'غير محددة'}.</li>
          <li><strong>أسلوب التعلم المفضل:</strong> {user?.preferences?.learningStyle || 'غير محدد'}.</li>
          <li><strong>الهدف السنوي:</strong> {user?.preferences?.targetGrade || 'غير محدد'}.</li>
          <li><strong>التوصية:</strong> ستظهر بعد توفر بيانات دراسة ونتائج موثوقة.</li>
        </ul>
      </div>
    </div>
  );
}
