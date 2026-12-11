import React from 'react';

export default function LiveCompetitionsSection() {
  const plannedCompetitions = [
    { id: 'c1', title: 'تحدي الرياضيات الأسبوعي', mode: 'فردي' },
    { id: 'c2', title: 'مسابقة العلوم والأحياء', mode: 'جماعي' },
    { id: 'c3', title: 'تحدي اللغة الإنجليزية', mode: 'ثنائي' }
  ];

  return (
    <div>
      <h2 className="section-title">المسابقات المباشرة المتزامنة</h2>
      <div className="status-banner">
        نظام المسابقات المباشرة قيد التجهيز. هذه أمثلة على أنواع المسابقات المخطط لها وليست فعاليات نشطة؛ لن نعرض أعداد مشاركين أو نتائج غير حقيقية.
      </div>
      <div className="grid-3">
        {plannedCompetitions.map((comp) => (
          <div key={comp.id} className="card">
            <span className="badge">{comp.mode}</span>
            <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '8px 0' }}>{comp.title}</h3>
            <p style={{ fontSize: '13px', color: '#4B5563', marginBottom: '12px' }}>سيتم تفعيلها بعد ربط الجلسات اللحظية وحفظ المشاركات والنتائج.</p>
            <button type="button" className="btn-secondary" disabled>غير متاحة بعد</button>
          </div>
        ))}
      </div>
    </div>
  );
}
