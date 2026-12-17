import React from 'react';

export default function LiveCompetitionsSection() {
  return (
    <section className="card" aria-labelledby="competitions-paused-title">
      <span className="badge">قيد التجهيز</span>
      <h2 id="competitions-paused-title" className="section-title">المسابقات المباشرة</h2>
      <p className="section-sub">
        المسابقات الحقيقية تحتاج إلى جلسات محفوظة في قاعدة البيانات، توقيت موحد، تحقق من الإجابات على الخادم، ومنع تكرار المحاولات والتلاعب بالنتائج.
      </p>
      <div className="status-banner" role="status">
        تم إيقاف بطاقات المشاركين والأسئلة والنتائج التجريبية. لن نعرض أعداد مشاركين وهمية أو نمنح نقاطاً قبل تشغيل نظام مسابقات حقيقي ومختبر.
      </div>
    </section>
  );
}
