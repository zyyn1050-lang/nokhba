import React, { useState } from 'react';

export default function OwnerAndFounderSection({ siteConfig, onUpdateSiteConfig }) {
  const [ownerAuthenticated] = useState(false);
  const [founderName, setFounderName] = useState(siteConfig?.founderName || 'مؤسسة ومطورة منصة NOKHBA');
  const [founderBio, setFounderBio] = useState(
    siteConfig?.founderBio ||
      'تأسست منصة NOKHBA | نُخبة برؤية تعليمية تهدف إلى تمكين طلاب المنهج اليمني من الأول الابتدائي وحتى الثالث الثانوي بأدوات رقمية مجانية وتفاعلية.'
  );
  const [taglineInput, setTaglineInput] = useState(siteConfig?.tagline || 'تعلّم اليوم، وتفوّق غداً');

  const handleSave = (e) => {
    e.preventDefault();
    if (onUpdateSiteConfig) {
      onUpdateSiteConfig({
        founderName,
        founderBio,
        tagline: taglineInput
      });
    }
  };

  return (
    <div className="grid-2">
      <div className="card">
        <span className="badge">صفحة مؤسسة الموقع</span>
        <h2 className="section-title" style={{ marginTop: '8px' }}>مؤسسة ومطورة موقع NOKHBA</h2>
        <p style={{ fontWeight: 800, color: '#6D28D9', marginBottom: '8px' }}>{founderName}</p>
        <p style={{ fontSize: '14px', color: '#374151', marginBottom: '12px' }}>{founderBio}</p>
        <div className="status-banner">
          الخصوصية محفوظة: لا تُعرض أي بيانات اتصال شخصية للمؤسسة دون موافقتها الصريحة.
        </div>
      </div>

      <div className="card">
        <span className="badge badge-dark">لوحة تحكم مالكة الموقع</span>
        <h2 className="section-title" style={{ marginTop: '8px' }}>إدارة النظام والصلاحيات</h2>

        {!ownerAuthenticated ? (
          <div>
            <p style={{ fontSize: '13px', color: '#4B5563', marginBottom: '10px' }}>
              لوحة الإدارة مقفلة في نسخة المعاينة. لن نقبل رمزاً شكلياً داخل المتصفح؛ يجب ربطها بمصادقة خادمية وصلاحيات مالكة موثقة قبل تفعيلها.
            </p>
            <div className="status-banner">الحماية الإدارية غير مكتملة — تم تعطيل فتح اللوحة لمنع الوصول غير المصرح به.</div>
          </div>
        ) : (
          <form onSubmit={handleSave} style={{ display: 'grid', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 700 }}>اسم مؤسسة الموقع (يظهر في صفحة المؤسسة):</label>
              <input className="input-field" value={founderName} onChange={(e) => setFounderName(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 700 }}>شعار المنصة:</label>
              <input className="input-field" value={taglineInput} onChange={(e) => setTaglineInput(e.target.value)} />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: 700 }}>نبذة ورسالة المنصة:</label>
              <textarea className="textarea-field" rows="3" value={founderBio} onChange={(e) => setFounderBio(e.target.value)} />
            </div>
            <button type="submit" className="btn-primary">حفظ التعديلات</button>
          </form>
        )}
      </div>
    </div>
  );
}
