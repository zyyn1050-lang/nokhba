import React from 'react';

export default function TeacherStudyRoomsSection() {
  return (
    <section className="card" aria-labelledby="study-rooms-paused-title">
      <span className="badge">قيد التجهيز</span>
      <h2 id="study-rooms-paused-title" className="section-title">غرف الدراسة والمعلمون</h2>
      <p className="section-sub">
        ستدعم الغرف مجموعات دراسية وسبورة مشتركة وواجبات بإشراف المعلمين، مع صلاحيات منفصلة لكل مجموعة.
      </p>
      <div className="status-banner" role="status">
        إنشاء الغرف والانضمام إليها متوقفان حالياً. نحتاج أولاً إلى تخزين دائم، والتحقق من أدوار المعلمين، وضوابط الدعوات، وإدارة البلاغات وحماية خصوصية الطلاب.
      </div>
    </section>
  );
}
