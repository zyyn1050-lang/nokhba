import React from 'react';

export default function CommunitySafeChatSection() {
  return (
    <section className="card" aria-labelledby="community-paused-title">
      <span className="badge">قيد التجهيز</span>
      <h2 id="community-paused-title" className="section-title">
        المجتمع الطلابي والدردشة
      </h2>
      <p className="section-sub">
        تم إيقاف النشر والرسائل التجريبية مؤقتاً. لن نعرض منشورات أو محادثات
        محلية بأسماء طلاب وهمية، ولن نوهم المستخدمين بأن الرسائل تُرسل إلى أشخاص حقيقيين.
      </p>
      <div className="status-banner" role="status">
        ستُتاح هذه الخدمات بعد استكمال قاعدة بيانات دائمة، وأدوات الإبلاغ والحظر
        والإشراف، والتحقق المناسب من الأهلية، واختبار صلاحيات الوصول وحماية خصوصية الطلاب.
      </div>
    </section>
  );
}
