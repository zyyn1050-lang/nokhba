import React, { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';

const TYPES = [
  { value: 'suggestion', label: 'اقتراح ميزة أو إضافة' },
  { value: 'improvement', label: 'تعديل أو تحسين' },
  { value: 'problem', label: 'مشكلة واجهتني' },
  { value: 'content', label: 'ملاحظة على كتاب أو محتوى' },
  { value: 'other', label: 'ملاحظة أخرى' }
];

export default function FeedbackSection({ user }) {
  const [type, setType] = useState('suggestion');
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [status, setStatus] = useState({ kind: '', message: '' });
  const [sending, setSending] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanDetails = details.trim();
    if (!cleanTitle || cleanTitle.length > 100 || cleanDetails.length < 10 || cleanDetails.length > 2000) {
      setStatus({ kind: 'error', message: 'اكتب عنواناً لا يتجاوز 100 حرف، وتفصيلاً من 10 إلى 2000 حرف.' });
      return;
    }
    if (!user?.id) {
      setStatus({ kind: 'error', message: 'سجّل الدخول أولاً حتى نستطيع متابعة الملاحظة والرد عليها.' });
      return;
    }
    if (!isSupabaseConfigured) {
      setStatus({ kind: 'error', message: 'خدمة استقبال الملاحظات غير متصلة حالياً. حاول لاحقاً.' });
      return;
    }
    setSending(true);
    setStatus({ kind: '', message: '' });
    try {
      const { error } = await supabase.from('user_feedback').insert({
        user_id: user.id,
        category: type,
        title: cleanTitle,
        details: cleanDetails
      });
      if (error) throw error;
      setTitle('');
      setDetails('');
      setStatus({ kind: 'success', message: 'وصلت ملاحظتك بنجاح. شكراً لمساعدتنا في تطوير نُخبة.' });
    } catch {
      setStatus({ kind: 'error', message: 'لم نتمكن من إرسال الملاحظة الآن. حاول مرة أخرى لاحقاً.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <section aria-labelledby="feedback-title">
      <div className="card" style={{ marginBottom: 18 }}>
        <span className="badge">نُخبة تتطور بمشاركتكم</span>
        <h2 id="feedback-title" className="section-title" style={{ marginTop: 10 }}>الملاحظات والاقتراحات</h2>
        <p className="section-sub" style={{ marginBottom: 0 }}>
          أخبرنا بما يعمل جيداً، وما يحتاج إلى تعديل، والميزات التي تتمنى إضافتها. تُرسل الملاحظة إلى فريق إدارة المنصة ولا تظهر للزوار.
        </p>
      </div>
      <form className="card" onSubmit={submit}>
        <label htmlFor="feedback-category">نوع الملاحظة</label>
        <select id="feedback-category" className="select-field" value={type} onChange={(e) => setType(e.target.value)} style={{ margin: '7px 0 14px' }}>
          {TYPES.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
        </select>
        <label htmlFor="feedback-title-input">عنوان مختصر</label>
        <input id="feedback-title-input" className="input-field" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={100} placeholder="مثال: إضافة اختبارات تفاعلية للعلوم" style={{ margin: '7px 0 14px' }} />
        <label htmlFor="feedback-details">التفاصيل</label>
        <textarea id="feedback-details" className="textarea-field" value={details} onChange={(e) => setDetails(e.target.value)} minLength={10} maxLength={2000} rows={6} placeholder="اشرح اقتراحك أو المشكلة، وما الذي تتوقع أن يحدث..." style={{ margin: '7px 0 14px', resize: 'vertical' }} />
        <p style={{ color: 'var(--gray-text)', fontSize: 12, marginBottom: 12 }}>لا تكتب كلمة مرورك أو رقم هاتفك أو أي معلومات شخصية حساسة.</p>
        <button className="btn-primary" type="submit" disabled={sending}>{sending ? 'جارٍ الإرسال...' : 'إرسال الملاحظة'}</button>
        {status.message && <p role="status" aria-live="polite" style={{ marginTop: 12, color: status.kind === 'success' ? 'var(--success)' : 'var(--danger)' }}>{status.message}</p>}
      </form>
    </section>
  );
}
