import React from 'react';

export default function TeacherStudyRoomsSection({ user }) {
  return (
    <div className="grid-2">
      <div>
        <h2 className="section-title">غرف الدراسة الجماعية والسبورة التفاعلية</h2>
        <p className="section-sub">غرف مشتركة للطلاب والمعلمين مع سبورة وتعاون لحظي.</p>
        <div className="status-banner">
          إنشاء الغرف والانضمام إليها متوقفان في هذه المعاينة؛ لم يتم ربط التخزين المشترك أو الاتصال اللحظي بعد، لذلك لا توجد غرف نشطة حالياً.
        </div>
        <div className="card" style={{ display: 'grid', gap: '10px' }}>
          <label style={{ fontSize: '13px', fontWeight: 700 }}>اسم غرفة المذاكرة</label>
          <input className="input-field" disabled placeholder="سيُتاح عند تفعيل الغرف المشتركة" />
          <button type="button" className="btn-secondary" disabled>إنشاء غرفة (قيد التجهيز)</button>
          <label style={{ fontSize: '13px', fontWeight: 700 }}>السبورة التفاعلية المشتركة</label>
          <textarea className="textarea-field" rows="4" disabled placeholder="ستعمل عند ربط الغرف بالخادم اللحظي." />
        </div>
      </div>

      <div>
        <h2 className="section-title">بوابة المعلمين والمجموعات التعليمية</h2>
        <p className="section-sub">صلاحيات المعلم محصورة بمجموعاته وطلابه دون صلاحيات إدارة الموقع الكاملة.</p>
        <div className="card">
          <span className="badge badge-dark">الدور الحالي: {user?.role === 'teacher' ? 'معلم' : 'معاينة بوابة المعلم'}</span>
          <h3 style={{ fontSize: '16px', fontWeight: 800, margin: '10px 0 6px' }}>إدارة المجموعات والواجبات</h3>
          <ul style={{ paddingRight: '18px', fontSize: '14px', color: '#374151', display: 'grid', gap: '6px' }}>
            <li>مجموعات دراسية برموز انضمام خاصة.</li>
            <li>واجبات واختبارات قصيرة مخصصة للمجموعة.</li>
            <li>تقارير تقدم الطلاب وملاحظات تربوية.</li>
          </ul>
          <div className="status-banner">أدوات المعلم غير مفعّلة بعد؛ يلزم بناء صلاحيات الخادم وربط المجموعات بقاعدة البيانات.</div>
        </div>
      </div>
    </div>
  );
}
