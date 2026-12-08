import React, { useState } from 'react';
import { SUBJECTS } from '../data/curriculum';
import { askAiBackend } from '../services/apiClient';

export default function AiAssistantSection({ user }) {
  const [selectedSubject, setSelectedSubject] = useState(SUBJECTS[0].name);
  const [mode, setMode] = useState('شرح مبسط');
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'مرحباً بك في مساعد NOKHBA AI المتخصص في المنهج اليمني. اختر المادة ونوع المساعدة وسأرشدك خطوة بخطوة دون اختراع معلومات غير مؤكدة.'
    }
  ]);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    const q = question.trim();
    setQuestion('');
    const backendResp = await askAiBackend(q, selectedSubject);
    const fallbackReply = backendResp?.configured
      ? backendResp.reply
      : `[وضع المعاينة المحلية — يلزم ربط مفتاح API خارجي للذكاء الاصطناعي الحي]
المادة: ${selectedSubject} | الأسلوب: ${mode}
بخصوص سؤالك "${q}":
1. نحدد المعطيات الأساسية من درس المنهج اليمني (${user?.grade || 'الصف الدراسي'}).
2. نشرح الفكرة خطوة بخطوة ونساعدك في فهم طريقة الحل بدلاً من الاكتفاء بالإجابة النهائية.
ملاحظة: إذا كانت المعلومة خارج النصوص المرجعية المحملة حالياً، سيوضح النظام ذلك بدقة.`;
    setMessages((prev) => [...prev, { sender: 'user', text: q }, { sender: 'bot', text: fallbackReply }]);
  };

  return (
    <div>
      <h2 className="section-title">المساعد الذكي NOKHBA AI</h2>
      <p className="section-sub">مساعدون متخصصون في مواد المنهج اليمني للشرح، التلخيص، خطوات الحل، والتدريب.</p>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
        {SUBJECTS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={selectedSubject === s.name ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setSelectedSubject(s.name)}
          >
            {s.assistant}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginBottom: '14px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
          {['شرح مبسط', 'حل مسألة بالخطوات', 'تلخيص درس', 'أسئلة تدريبية', 'مساعدة في الواجب'].map((m) => (
            <button key={m} type="button" className={mode === m ? 'btn-primary' : 'btn-secondary'} onClick={() => setMode(m)}>
              {m}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gap: '10px', maxHeight: '320px', overflowY: 'auto', marginBottom: '12px' }}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                background: msg.sender === 'bot' ? '#F8F7FC' : '#EDE9FE',
                border: '1px solid #E5E7EB',
                borderRadius: '12px',
                padding: '12px',
                whiteSpace: 'pre-line',
                fontSize: '14px'
              }}
            >
              <strong>{msg.sender === 'bot' ? `NOKHBA AI (${selectedSubject}): ` : 'أنت: '}</strong>
              {msg.text}
            </div>
          ))}
        </div>

        <form onSubmit={handleAsk} style={{ display: 'flex', gap: '8px' }}>
          <input
            className="input-field"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="اكتب سؤالك في المنهج اليمني هنا..."
          />
          <button type="submit" className="btn-primary">إرسال</button>
        </form>
      </div>
    </div>
  );
}
