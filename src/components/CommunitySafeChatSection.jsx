import React, { useState } from 'react';

export default function CommunitySafeChatSection({ user }) {
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'سارة الحميري',
      grade: 'الصف التاسع الأساسي',
      school: 'مدارس النخبة النموذجية - صنعاء',
      text: 'ملخص سريع لقوانين المساحات في الرياضيات جاهز للمراجعة قبل الاختبار الأسبوعي.',
      likes: 12
    }
  ]);
  const [newPost, setNewPost] = useState('');
  const [chatAllowFrom, setChatAllowFrom] = useState('زملاء الصف والمدرسة فقط');
  const [chatMessages, setChatMessages] = useState([
    { from: 'أحمد الزبيري', text: 'هل راجعتم الفصل الأول من كتاب العلوم؟' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const isEligibleForChat = (user?.age || 14) >= 12;

  const publishPost = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;
    setPosts((prev) => [
      {
        id: Date.now(),
        author: user?.displayName || 'طالب نُخبة',
        grade: user?.grade || 'الصف التاسع الأساسي',
        school: user?.schoolName || 'مدرسة مسجلة',
        text: newPost.trim(),
        likes: 0
      },
      ...prev
    ]);
    setNewPost('');
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim() || !isEligibleForChat) return;
    setChatMessages((prev) => [...prev, { from: user?.displayName || 'أنت', text: chatInput.trim() }]);
    setChatInput('');
  };

  return (
    <div className="grid-2">
      <div>
        <h2 className="section-title">المجتمع الطلابي التعليمي</h2>
        <p className="section-sub">مشاركة الملخصات والإنجازات التعليمية ضمن بيئة آمنة خاضعة للإشراف.</p>

        <form onSubmit={publishPost} className="card" style={{ marginBottom: '14px' }}>
          <textarea
            className="textarea-field"
            rows="3"
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="شارك ملخصاً أو فائدة تعليمية مع زملائك..."
          />
          <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>نشر في المجتمع</button>
        </form>

        <div style={{ display: 'grid', gap: '12px' }}>
          {posts.map((p) => (
            <div key={p.id} className="card">
              <div style={{ fontWeight: 800 }}>{p.author}</div>
              <div style={{ fontSize: '12px', color: '#6D28D9', marginBottom: '6px' }}>{p.grade} • {p.school}</div>
              <p style={{ fontSize: '14px', marginBottom: '10px' }}>{p.text}</p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setPosts((prev) => prev.map((x) => (x.id === p.id ? { ...x, likes: x.likes + 1 } : x)))}
                >
                  إعجاب ({p.likes})
                </button>
                <button type="button" className="btn-secondary">إبلاغ للمراجعة</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="section-title">نظام الدردشة الآمنة (12 سنة فأكثر)</h2>
        <p className="section-sub">ضوابط خصوصية صارمة ومنع الرسائل غير المقيدة وحماية بيانات الاتصال.</p>

        <div className="card">
          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontSize: '13px', fontWeight: 700 }}>إعدادات الخصوصية (من يستطيع مراسلتي):</label>
            <select className="select-field" value={chatAllowFrom} onChange={(e) => setChatAllowFrom(e.target.value)}>
              <option value="زملاء الصف والمدرسة فقط">زملاء الصف والمدرسة فقط</option>
              <option value="المتابعون فقط">المتابعون فقط</option>
              <option value="إيقاف استقبال الرسائل">إيقاف استقبال الرسائل</option>
            </select>
          </div>

          {!isEligibleForChat ? (
            <div className="status-banner">
              الدردشة الخاصة متاحة للطلاب من عمر 12 سنة فما فوق وفق ضوابط التحقق من العمر.
            </div>
          ) : (
            <>
              <div style={{ display: 'grid', gap: '8px', maxHeight: '220px', overflowY: 'auto', marginBottom: '12px' }}>
                {chatMessages.map((m, idx) => (
                  <div key={idx} style={{ background: '#F8F7FC', padding: '10px', borderRadius: '10px', fontSize: '13px' }}>
                    <strong>{m.from}: </strong>{m.text}
                  </div>
                ))}
              </div>
              <form onSubmit={sendMessage} style={{ display: 'flex', gap: '8px' }}>
                <input className="input-field" value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="اكتب رسالة تعليمية..." />
                <button type="submit" className="btn-primary">إرسال</button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
