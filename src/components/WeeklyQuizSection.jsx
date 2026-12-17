import React, { useState } from 'react';
import { WEEKLY_QUIZ_QUESTIONS } from '../data/curriculum';

export default function WeeklyQuizSection({ onAwardPoints, onSaveQuizResult, isSignedIn = false }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [saveStatus, setSaveStatus] = useState('idle');

  const selectAnswer = (qId, opt) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: opt }));
  };

  const handleSubmit = async () => {
    setSubmitted(true);
    let score = 0;
    const weakTopics = [];
    WEEKLY_QUIZ_QUESTIONS.forEach((q) => {
      if (answers[q.id] === q.answer) {
        score += 1;
      } else {
        weakTopics.push(`${q.subject}: ${q.lesson}`);
      }
    });
    if (onAwardPoints) onAwardPoints(score * 15, 'إكمال الاختبار الأسبوعي');
    if (onSaveQuizResult) {
      setSaveStatus('saving');
      try {
        const result = await onSaveQuizResult({
          score,
          total: WEEKLY_QUIZ_QUESTIONS.length,
          weakTopics,
          date: new Date().toLocaleDateString('ar-YE')
        });
        setSaveStatus(result?.ok ? (result.scope === 'account' ? 'saved' : 'session') : 'error');
      } catch {
        setSaveStatus('error');
      }
    }
  };

  const scoreCount = WEEKLY_QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.answer).length;

  return (
    <div>
      <h2 className="section-title">الاختبارات الأسبوعية التلقائية</h2>
      <p className="section-sub">تصحيح فوري مع شرح الإجابات وتحديد الدروس التي تحتاج إلى مراجعة.</p>

      <div style={{ display: 'grid', gap: '14px' }}>
        {WEEKLY_QUIZ_QUESTIONS.map((q, idx) => (
          <div key={q.id} className="card">
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <span className="badge">{q.subject}</span>
              <span className="badge badge-dark">{q.lesson}</span>
            </div>
            <p style={{ fontWeight: 700, marginBottom: '10px' }}>{idx + 1}. {q.question}</p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {q.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={answers[q.id] === opt ? 'btn-primary' : 'btn-secondary'}
                  onClick={() => selectAnswer(q.id, opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
            {submitted && (
              <div className="status-banner" style={{ marginTop: '10px' }}>
                <strong>{answers[q.id] === q.answer ? 'إجابة صحيحة ✓' : `إجابة غير صحيحة ✗ (الصحيح: ${q.answer})`}</strong>
                <div>الشرح: {q.explanation}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '16px', display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        {!submitted ? (
          <button type="button" className="btn-primary" onClick={handleSubmit}>تصحيح الاختبار وحفظ النتيجة</button>
        ) : (
          <>
            <span className="badge">النتيجة: {scoreCount} من {WEEKLY_QUIZ_QUESTIONS.length}</span>
            <button type="button" className="btn-secondary" onClick={() => { setAnswers({}); setSubmitted(false); setSaveStatus('idle'); }}> 
              إعادة المحاولة
            </button>
          </>
        )}
      {saveStatus === 'saving' && <div className="status-banner">جارٍ حفظ نتيجتك...</div>}
      {saveStatus === 'saved' && <div className="status-banner">تم حفظ النتيجة في حسابك.</div>}
      {saveStatus === 'session' && <div className="status-banner">تم تسجيل النتيجة لهذه الجلسة فقط. سجّل الدخول لحفظ نتائجك في حسابك.</div>}
      {saveStatus === 'error' && <div className="status-banner">تعذّر حفظ النتيجة في الحساب؛ بقيت ظاهرة لهذه الجلسة فقط.</div>}
      </div>
    </div>
  );
}
