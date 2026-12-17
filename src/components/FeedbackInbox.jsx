import React, { useCallback, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';

const STATUS = [
  { value: 'new', label: 'جديدة' },
  { value: 'reviewing', label: 'قيد المراجعة' },
  { value: 'planned', label: 'مخطط لتنفيذها' },
  { value: 'completed', label: 'مكتملة' },
  { value: 'declined', label: 'لن تُنفذ حالياً' }
];
const CATEGORIES = {
  suggestion: 'اقتراح ميزة',
  improvement: 'تحسين',
  problem: 'مشكلة',
  content: 'ملاحظة على المحتوى',
  other: 'أخرى'
};

export default function FeedbackInbox() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [state, setState] = useState('loading');
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    if (!isSupabaseConfigured) { setState('unavailable'); return; }
    setState('loading');
    const { data: auth } = await supabase.auth.getUser();
    if (!auth?.user) { setState('denied'); return; }
    const { data: profile, error: profileError } = await supabase.from('profiles').select('role,is_suspended').eq('id', auth.user.id).maybeSingle();
    if (profileError || profile?.role !== 'owner' || profile?.is_suspended) { setState('denied'); return; }
    const { data, error } = await supabase.from('user_feedback')
      .select('id,category,title,details,status,created_at')
      .order('created_at', { ascending: false })
      .limit(100);
    if (error) { setState('error'); return; }
    setItems(data || []);
    setState('ready');
  }, []);

  useEffect(() => { load(); }, [load]);

  const changeStatus = async (id, status) => {
    setBusyId(id);
    const { error } = await supabase.from('user_feedback').update({ status }).eq('id', id);
    if (!error) setItems(current => current.map(item => item.id === id ? { ...item, status } : item));
    setBusyId(null);
  };

  const visible = filter === 'all' ? items : items.filter(item => item.status === filter);
  return <section className="card" style={{ marginTop: 18 }}>
    <div style={{display:'flex',justifyContent:'space-between',gap:10,flexWrap:'wrap',alignItems:'center'}}>
      <div><span className="badge">خاص بالمالكة</span><h3 className="section-title" style={{marginTop:8}}>صندوق ملاحظات الطلاب</h3></div>
      <button type="button" className="btn-secondary" onClick={load}>تحديث القائمة</button>
    </div>
    {state === 'loading' && <p>جارٍ تحميل الملاحظات...</p>}
    {state === 'unavailable' && <div className="status-banner">خدمة قاعدة البيانات غير متصلة.</div>}
    {state === 'denied' && <div className="status-banner">لا تتوفر صلاحية عرض هذا الصندوق لهذا الحساب.</div>}
    {state === 'error' && <div className="status-banner">تعذر تحميل الملاحظات. تحققي من الاتصال والصلاحيات.</div>}
    {state === 'ready' && <>
      <label htmlFor="feedback-filter">تصفية الملاحظات</label>
      <select id="feedback-filter" className="select-field" value={filter} onChange={e=>setFilter(e.target.value)} style={{margin:'7px 0 14px'}}>
        <option value="all">جميع الملاحظات ({items.length})</option>
        {STATUS.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
      {visible.length === 0 ? <div className="status-banner">لا توجد ملاحظات في هذا التصنيف حالياً.</div> : <div style={{display:'grid',gap:12}}>
        {visible.map(item=><article key={item.id} className="status-banner" style={{margin:0,background:'var(--bg-card)'}}>
          <div style={{display:'flex',justifyContent:'space-between',gap:8,flexWrap:'wrap'}}>
            <strong>{item.title}</strong><span className="badge">{CATEGORIES[item.category] || 'أخرى'}</span>
          </div>
          <p style={{whiteSpace:'pre-wrap',margin:'8px 0'}}>{item.details}</p>
          <small style={{color:'var(--gray-text)'}}>{new Date(item.created_at).toLocaleString('ar-YE')}</small>
          <label style={{display:'block',marginTop:10}}>حالة المتابعة
            <select className="select-field" value={item.status} disabled={busyId===item.id} onChange={e=>changeStatus(item.id,e.target.value)} style={{marginTop:6}}>
              {STATUS.map(s=><option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </label>
        </article>)}
      </div>}
    </>}
  </section>;
}
