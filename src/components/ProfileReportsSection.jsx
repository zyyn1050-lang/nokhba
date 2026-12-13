import React from 'react';
import { LEVELS_CONFIG } from '../data/curriculum';

export default function ProfileReportsSection({ user, quizHistory }) {
  const points = Number.isFinite(user?.points) ? user.points : null;
  const currentLevel = points === null
    ? null
    : [...LEVELS_CONFIG].reverse().find((level) => points >= level.minPoints)?.name || 'مبتدئ';

  return (
    <div className="grid-2">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span className="badge">الملف الشخصي</span>
          {currentLevel && <span className="badge badge-dark">المستوى: {currentLevel}</span>}
        </div>
        <h2 style={{ fontSize: '20px', fontWeight: 800 }}>{user?.displayName || 'حساب الطالب'}</h2>
        <p style={{ fontSize: '14px', color: '#4B5563', marginTop: '4px' }}>
          الصف الدراسي: <strong>{user?.grade || 'غير محدد'}</strong>
        </p>
        <p style={{ fontSize: '14px', color: '#6D28D9', marginTop: '4px' }}>
          المدرسة: <strong>{user?.schoolName || 'غير محددة'}</strong>
        </p>
        <div className="status-banner" style={{ marginTop: '14px' }}>
          لا يظهر العمر أو البريد الإلكتروني أو الموقع الجغرافي في الملف العام.
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <span className="badge">النقاط: {points === null ? 'غير متاحة' : points}</span>
          <span className="badge">الاختبارات المكتملة في هذه الجلسة: {quizHistory?.length || 0}</span>
        </div>
        <p style={{ fontSize: '12px', color: '#6B7280', marginTop: '10px' }}>
          لا تُعرض أوسمة أو إنجازات غير مسجلة ومتحقق منها في الحساب.
        </p>
      </div>

      <div className="card">
        <h3 className="section-title">خطة الدراسة والتقرير</h3>
        <ul style={{ paddingRight: '18px', fontSize: '14px', display: 'grid', gap: '8px', marginTop: '10px' }}>
          <li><strong>المادة ذات الأولوية:</strong> {user?.preferences?.difficultSubject || 'لم تُحدد بعد'}.</li>
          <li><strong>أسلوب التعلم:</strong> {user?.preferences?.learningStyle || 'لم يُحدد بعد'}.</li>
          <li><strong>الهدف الدراسي:</strong> {user?.preferences?.targetGrade || 'لم يُحدد بعد'}.</li>
          <li>ستظهر التوصيات الأسبوعية بعد ربط سجل الدراسة والاختبارات الدائم.</li>
        </ul>
      </div>
    </div>
  );
}
