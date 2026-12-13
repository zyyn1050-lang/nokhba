import React, { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';

const DEFAULT_CONFIG = {
  tagline: 'تعلّم اليوم، وتفوّق غداً',
  founderName: 'مؤسسة ومطورة منصة NOKHBA',
  founderBio: 'تأسست منصة NOKHBA | نُخبة برؤية تعليمية تهدف إلى تمكين طلاب المنهج اليمني من الأول الابتدائي وحتى الثالث الثانوي بأدوات رقمية مجانية وتفاعلية.'
};

const STAT_TABLES = [
  ['الطلاب والحسابات', 'profiles'],
  ['الكتب المسجلة', 'book_editions'],
  ['نتائج الاختبارات', 'quiz_results'],
  ['المسابقات', 'competitions'],
  ['سجلات الإدارة', 'audit_logs']
];

export default function OwnerAndFounderSection({ siteConfig, onUpdateSiteConfig }) {
  const [config, setConfig] = useState({ ...DEFAULT_CONFIG, ...siteConfig });
  const [ownerState, setOwnerState] = useState('loading');
  const [stats, setStats] = useState([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;

    async function load() {
      if (!isSupabaseConfigured) {
        if (active) setOwnerState('not_configured');
        return;
      }

      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (!active) return;
      if (authError || !authData?.user) {
        setOwnerState('signed_out');
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role,is_suspended')
        .eq('id', authData.user.id)
        .maybeSingle();

      if (!active) return;
      if (profileError || !profile) {
        setOwnerState('unverified');
        return;
      }
      if (profile.role !== 'owner' || profile.is_suspended) {
        setOwnerState('denied');
        return;
      }

      setOwnerState('owner');

      const [{ data: settings }, ...countResults] = await Promise.all([
        supabase.from('site_settings').select('tagline,founder_name,founder_bio').eq('id', 'main').maybeSingle(),
        ...STAT_TABLES.map(([, table]) => supabase.from(table).select('*', { count: 'exact', head: true }))
      ]);

      if (!active) return;
      if (settings) {
        const next = {
          tagline: settings.tagline,
          founderName: settings.founder_name,
          founderBio: settings.founder_bio
        };
        setConfig(next);
        onUpdateSiteConfig?.(next);
      }

      setStats(STAT_TABLES.map(([label], index) => ({
        label,
        count: countResults[index]?.error ? null : countResults[index]?.count ?? 0
      })));
    }

    load().catch(() => {
      if (active) setOwnerState('error');
    });

    return () => { active = false; };
  }, [onUpdateSiteConfig]);

  const updateField = (field, value) => setConfig((current) => ({ ...current, [field]: value }));

  const handleSave = async (event) => {
    event.preventDefault();
    if (ownerState !== 'owner' || busy) return;
    setBusy(true);
    setNotice('');

    const { data: authData } = await supabase.auth.getUser();
    if (!authData?.user) {
      setNotice('انتهت جلسة الدخول. سجّلي الدخول مجدداً.');
      setBusy(false);
      return;
    }

    const { error } = await supabase
      .from('site_settings')
      .update({
        tagline: config.tagline.trim(),
        founder_name: config.founderName.trim(),
        founder_bio: config.founderBio.trim(),
        updated_at: new Date().toISOString(),
        updated_by: authData.user.id
      })
      .eq('id', 'main');

    setBusy(false);
    if (error) {
      setNotice('تعذّر حفظ الإعدادات. تحققي من صلاحيات المالك والاتصال ثم أعيدي المحاولة.');
      return;
    }

    onUpdateSiteConfig?.(config);
    setNotice('تم حفظ إعدادات المنصة في قاعدة البيانات بنجاح.');
  };

  return (
    <div className="grid-2">
      <div className="card">
        <span className="badge">صفحة مؤسسة الموقع</span>
        <h2 className="section-title" style={{ marginTop: '8px' }}>مؤسسة ومطورة موقع NOKHBA</h2>
        <p style={{ fontWeight: 800, color: '#6D28D9', marginBottom: '8px' }}>{config.founderName}</p>
        <p style={{ fontSize: '14px', color: '#374151', marginBottom: '12px' }}>{config.founderBio}</p>
        <div className="status-banner">
          الخصوصية محفوظة: لا تُعرض بيانات الاتصال الشخصية للمؤسسة.
        </div>
      </div>

      <div className="card">
        <span className="badge badge-dark">لوحة تحكم مالكة الموقع</span>
        <h2 className="section-title" style={{ marginTop: '8px' }}>إدارة المنصة</h2>

        {ownerState === 'loading' && <p role="status">جارٍ التحقق من صلاحية الحساب...</p>}
        {ownerState === 'not_configured' && <div className="status-banner">خدمة قاعدة البيانات غير مهيأة.</div>}
        {ownerState === 'signed_out' && <div className="status-banner">سجّلي الدخول بحساب المالكة لفتح لوحة الإدارة.</div>}
        {ownerState === 'denied' && <div className="status-banner">هذا القسم متاح لحساب المالكة فقط.</div>}
        {ownerState === 'unverified' && <div className="status-banner">تعذّر التحقق من دور الحساب من قاعدة البيانات.</div>}
        {ownerState === 'error' && <div className="status-banner">حدث خطأ أثناء تحميل لوحة الإدارة.</div>}

        {ownerState === 'owner' && (
          <>
            <h3 style={{ margin: '14px 0 8px', fontWeight: 800 }}>ملخص المنصة</h3>
            <div className="grid-2">
              {stats.map((item) => (
                <div className="card" key={item.label} style={{ padding: '12px' }}>
                  <div style={{ fontSize: '12px', color: '#6B7280' }}>{item.label}</div>
                  <strong style={{ fontSize: '22px' }}>{item.count === null ? 'غير متاح' : item.count}</strong>
                </div>
              ))}
            </div>

            <form onSubmit={handleSave} style={{ display: 'grid', gap: '10px', marginTop: '16px' }}>
              <h3 style={{ fontWeight: 800 }}>إعدادات صفحة المؤسسة</h3>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 700 }}>اسم المؤسسة:</label>
                <input className="input-field" maxLength={120} value={config.founderName} onChange={(e) => updateField('founderName', e.target.value)} required />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 700 }}>شعار المنصة:</label>
                <input className="input-field" maxLength={160} value={config.tagline} onChange={(e) => updateField('tagline', e.target.value)} required />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: 700 }}>نبذة ورسالة المنصة:</label>
                <textarea className="textarea-field" rows="3" maxLength={1200} value={config.founderBio} onChange={(e) => updateField('founderBio', e.target.value)} required />
              </div>
              <button type="submit" className="btn-primary" disabled={busy}>{busy ? 'جارٍ الحفظ...' : 'حفظ الإعدادات'}</button>
              {notice && <div className="status-banner" role="status">{notice}</div>}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
