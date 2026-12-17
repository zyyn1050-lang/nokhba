import React, { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';
import FeedbackInbox from './FeedbackInbox';

const NAV_ITEMS = [
  { id: 'home', label: 'الرئيسية' }, { id: 'library', label: 'المكتبة التعليمية' },
  { id: 'labs', label: 'الأنشطة والمختبرات' }, { id: 'ai', label: 'المساعد الذكي' },
  { id: 'quizzes', label: 'الاختبارات' }, { id: 'competitions', label: 'المسابقات المباشرة' },
  { id: 'community', label: 'المجتمع والدردشة' }, { id: 'rooms', label: 'غرف الدراسة والمعلمون' },
  { id: 'profile', label: 'ملفي والتقارير' }, { id: 'owner', label: 'المؤسسة ولوحة المالكة' }, { id: 'feedback', label: 'الملاحظات والاقتراحات' }
];
const THEMES = [
  { name: 'وردي ناعم', key: 'rose', primary: '#A85578', primaryDark: '#873B5C', soft: '#FCEEF3', background: '#FFFBFC', card: '#FFFFFF', text: '#29212A', border: '#F1DCE5' },
  { name: 'موف أنيق', key: 'mauve', primary: '#8064A8', primaryDark: '#624785', soft: '#F1ECF8', background: '#FCFAFF', card: '#FFFFFF', text: '#282331', border: '#E5DDF0' },
  { name: 'أزرق هادئ', key: 'blue', primary: '#3976A8', primaryDark: '#28577F', soft: '#EAF3FA', background: '#F8FBFE', card: '#FFFFFF', text: '#1D2B38', border: '#DCE8F1' },
  { name: 'أخضر لطيف', key: 'green', primary: '#43866E', primaryDark: '#2F6753', soft: '#EAF5F0', background: '#F9FCFA', card: '#FFFFFF', text: '#20332B', border: '#DCEBE3' },
  { name: 'ليلي داكن', key: 'dark', primary: '#B38AE0', primaryDark: '#9670C5', soft: '#30283B', background: '#19151F', card: '#241E2C', text: '#F6F0FA', border: '#41364C' }
];
const DEFAULT_NAV = NAV_ITEMS.map(x => x.id);
const DEFAULT_HOME = ['robot', 'daily', 'plan', 'status'];
const HOME_LABELS = { robot: 'مساعد نُخبة', daily: 'التحدي اليومي', plan: 'خطة الدراسة', status: 'حالة الخدمات' };

export default function OwnerAndFounderSection({ siteConfig, onUpdateSiteConfig, onUpdateAppearance }) {
  const [ownerState, setOwnerState] = useState('loading');
  const [config, setConfig] = useState({ ...siteConfig });
  const [navOrder, setNavOrder] = useState(DEFAULT_NAV);
  const [homeOrder, setHomeOrder] = useState(DEFAULT_HOME);
  const [theme, setTheme] = useState(THEMES[0]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      if (!isSupabaseConfigured) { setOwnerState('not_configured'); return; }
      const { data: auth } = await supabase.auth.getUser();
      if (!auth?.user) { setOwnerState('signed_out'); return; }
      const { data: profile, error } = await supabase.from('profiles').select('role,is_suspended').eq('id', auth.user.id).maybeSingle();
      if (!active) return;
      if (error || !profile) { setOwnerState('unverified'); return; }
      if (profile.role !== 'owner' || profile.is_suspended) { setOwnerState('denied'); return; }
      setOwnerState('owner');
      const { data } = await supabase.from('site_settings').select('tagline,founder_name,founder_bio,theme,nav_order,home_order').eq('id','main').maybeSingle();
      if (!active || !data) return;
      const next = { tagline: data.tagline, founderName: data.founder_name, founderBio: data.founder_bio };
      setConfig(next);
      setTheme(THEMES.find(t => t.key === data.theme?.key) || THEMES[0]);
      setNavOrder(Array.isArray(data.nav_order) ? [...data.nav_order, ...DEFAULT_NAV.filter(id => !data.nav_order.includes(id))] : DEFAULT_NAV);
      setHomeOrder(Array.isArray(data.home_order) ? data.home_order : DEFAULT_HOME);
      onUpdateSiteConfig?.(next);
      onUpdateAppearance?.({ theme: data.theme || THEMES[0], navOrder: data.nav_order || DEFAULT_NAV, homeOrder: data.home_order || DEFAULT_HOME });
    }
    load().catch(() => active && setOwnerState('error'));
    return () => { active = false; };
  }, [onUpdateSiteConfig, onUpdateAppearance]);

  const move = (list, setter, id, direction) => {
    const next = [...list];
    const index = next.indexOf(id);
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setter(next);
  };

  const save = async (event) => {
    event.preventDefault();
    if (ownerState !== 'owner' || busy) return;
    setBusy(true); setNotice('');
    const { data: auth } = await supabase.auth.getUser();
    const { error } = await supabase.from('site_settings').update({
      tagline: config.tagline, founder_name: config.founderName, founder_bio: config.founderBio,
      theme, nav_order: navOrder, home_order: homeOrder,
      updated_at: new Date().toISOString(), updated_by: auth?.user?.id
    }).eq('id','main');
    setBusy(false);
    if (error) { setNotice('تعذّر الحفظ. تحققي من الاتصال وصلاحيات الحساب.'); return; }
    onUpdateSiteConfig?.(config);
    onUpdateAppearance?.({ theme, navOrder, homeOrder });
    setNotice('تم حفظ المظهر وترتيب الصفحة وإعدادات المؤسسة لجميع الزوار.');
  };

  return <div className="grid-2">
    <section className="card">
      <span className="badge">صفحة المؤسسة</span>
      <h2 className="section-title">مؤسسة ومطورة موقع NOKHBA</h2>
      <strong>{config.founderName}</strong><p>{config.founderBio}</p>
      <div className="status-banner">لا تظهر بيانات الاتصال الشخصية للمؤسسة.</div>
    </section>
    <section className="card">
      <span className="badge badge-dark">لوحة المالكة</span><h2 className="section-title">إدارة المظهر وترتيب الصفحة</h2>
      {ownerState === 'loading' && <p>جارٍ التحقق من صلاحية الحساب...</p>}
      {ownerState === 'signed_out' && <div className="status-banner">سجّلي الدخول بحساب المالكة.</div>}
      {ownerState === 'denied' && <div className="status-banner">هذا القسم مخصص للمالكة فقط.</div>}
      {(ownerState === 'unverified' || ownerState === 'error' || ownerState === 'not_configured') && <div className="status-banner">تعذّر التحقق من صلاحية المالك أو الاتصال بقاعدة البيانات.</div>}
      {ownerState === 'owner' && <form onSubmit={save} style={{display:'grid',gap:14}}>
        <h3>ثيم واجهة الموقع</h3>
        <div className="theme-options">
          {THEMES.map(item => <button type="button" key={item.key} onClick={() => setTheme(item)} className={theme.key===item.key?'theme-choice selected':'theme-choice'} style={{'--swatch':item.primary,'--swatch-soft':item.soft}} aria-pressed={theme.key===item.key}>
            <span className="theme-dot"/>{item.name}
          </button>)}
        </div>
        <h3>ترتيب شريط التنقل</h3>
        <p className="section-sub">حرّكي الأقسام للأعلى أو الأسفل. سيظهر الترتيب نفسه لجميع الزوار.</p>
        {navOrder.map((id,index) => <div className="order-row" key={id}><span>{index+1}. {NAV_ITEMS.find(x=>x.id===id)?.label || id}</span><div><button type="button" className="btn-secondary" disabled={index===0} onClick={()=>move(navOrder,setNavOrder,id,-1)}>↑</button> <button type="button" className="btn-secondary" disabled={index===navOrder.length-1} onClick={()=>move(navOrder,setNavOrder,id,1)}>↓</button></div></div>)}
        <h3>ترتيب أنشطة الصفحة الرئيسية</h3>
        {homeOrder.map((id,index)=><div className="order-row" key={id}><span>{index+1}. {HOME_LABELS[id]}</span><div><button type="button" className="btn-secondary" disabled={index===0} onClick={()=>move(homeOrder,setHomeOrder,id,-1)}>↑</button> <button type="button" className="btn-secondary" disabled={index===homeOrder.length-1} onClick={()=>move(homeOrder,setHomeOrder,id,1)}>↓</button></div></div>)}
        <h3>بيانات المؤسسة</h3>
        <label>اسم المؤسسة<input className="input-field" maxLength={120} value={config.founderName||''} onChange={e=>setConfig({...config,founderName:e.target.value})}/></label>
        <label>شعار المنصة<input className="input-field" maxLength={160} value={config.tagline||''} onChange={e=>setConfig({...config,tagline:e.target.value})}/></label>
        <label>نبذة المؤسسة<textarea className="textarea-field" rows="3" maxLength={1200} value={config.founderBio||''} onChange={e=>setConfig({...config,founderBio:e.target.value})}/></label>
        <button className="btn-primary" type="submit" disabled={busy}>{busy?'جارٍ الحفظ...':'حفظ ونشر الإعدادات'}</button>
        {notice && <div className="status-banner" role="status">{notice}</div>}
      </form>}
    </section>
    {ownerState === 'owner' && <FeedbackInbox />}
  </div>;
}
