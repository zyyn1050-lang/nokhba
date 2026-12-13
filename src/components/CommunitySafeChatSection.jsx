import React from 'react';

export default function CommunitySafeChatSection() {
  return (
    <section className="grid-2" aria-labelledby="community-title">
      <div>
        <h2 id="community-title" className="section-title">المجتمع الطلابي</h2>
        <div className="card" role="status">
          <h3>المجتمع قيد التجهيز</h3>
          <p>
            لم يُفعّل النشر العام بعد. ستظهر المشاركات الحقيقية هنا بعد ربط
            أدوات الإشراف والإبلاغ والحظر وتطبيق صلاحيات قاعدة البيانات.
          </p>
          <p>
            لا نعرض منشورات تجريبية أو أسماء طلاب وهمية على أنها محتوى حقيقي.
          </p>
        </div>
      </div>

      <div>
        <h2 className="section-title">الرسائل الخاصة</h2>
        <div className="card" role="status">
          <h3>المراسلة الخاصة غير متاحة حالياً</h3>
          <p>
            لن نفعّل إرسال الرسائل بين الطلاب حتى تكتمل ضوابط حماية القاصرين،
            والتحقق العمري الموثوق، وإعدادات الخصوصية، والإبلاغ والإشراف.
          </p>
          <p>
            واجهة الدردشة السابقة كانت محلية ولا ترسل رسائل حقيقية، لذلك أوقفنا
            عرضها حتى لا توحي للطلاب بأن التواصل آمن ومتاح بينما هو غير موصول.
          </p>
        </div>
      </div>
    </section>
  );
}
