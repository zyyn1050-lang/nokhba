import React, { useState } from 'react';

export default function LiveCompetitionsSection({ onAwardPoints }) {
  const [joinedId, setJoinedId] = useState(null);
  const [answered, setAnswered] = useState(false);

  const competitions = [
    { id: 'c1', title: 'تحدي الرياضيات الأسبوعي — التاسع الأساسي', mode: 'فردي / مباشر', participants: 14 },
    { id: 'c2', title: 'مسابقة العلوم والأحياء — المرحلة الإعدادية', mode: 'جماعي', participants: 22 },
    { id: 'c3', title: 'تحدي اللغة الإنجليزية — الثانوية العامة', mode: 'تحدي ثنائي', participants: 8 }
  ];

  return (
    <div>
      <h2 className="section-title">المسابقات المباشرة المتزامنة</h2>
      <div className="status-banner">
        ملاحظة تقنية: واجهة الانضمام واحتساب النقاط جاهزة؛ يتطلب التزامن اللحظي الحقيقي بين عدة أجهزة تفعيل خادم WebSockets (المتغير VITE_REALTIME_WS_URL).
      </div>

      <div className="grid-3">
        {competitions.map((comp) => (
          <div key={comp.id} className="card">
            <span className="badge">{comp.mode}</span>
            <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '8px 0' }}>{comp.title}</h3>
            <p style={{ fontSize: '13px', color: '#4B5563', marginBottom: '12px' }}>المشاركون في الانتظار: {comp.participants}</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => { setJoinedId(comp.id); setAnswered(false); }}
            >
              انضمام إلى المسابقة
            </button>
          </div>
        ))}
      </div>

      {joinedId && (
        <div className="card" style={{ marginTop: '18px', border: '2px solid #6D28D9' }}>
          <h3 style={{ fontSize: '17px', fontWeight: 800, marginBottom: '8px' }}>سؤال الجولة المباشرة</h3>
          <p style={{ marginBottom: '12px' }}>ما ناتج: 12 × 8 + 4 ؟</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['96', '100', '104'].map((opt) => (
              <button
                key={opt}
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setAnswered(true);
                  if (opt === '100' && onAwardPoints) onAwardPoints(30, 'فوز في جولة مسابقة');
                }}
              >
                {opt}
              </button>
            ))}
          </div>
          {answered && <div className="status-banner" style={{ marginTop: '10px' }}>تم تسجيل إجابتك وتحديث لوحة الترتيب (+30 نقطة للإجابة الصحيحة 100).</div>}
        </div>
      )}
    </div>
  );
}
