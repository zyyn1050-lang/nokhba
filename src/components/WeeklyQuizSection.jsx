import React, { useState } from 'react';
import { WEEKLY_QUIZ_QUESTIONS } from '../data/curriculum';

export default function WeeklyQuizSection({ onAwardPoints, onSaveQuizResult }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveNotice, setSaveNotice] = useState('');

  const selectAnswer = (qId, opt) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: opt }));
  };

  const handleSubmit = async () => {
    if (submitted || saving) return;
    setSaving(true);
    let score = 0;
    const weakTopics = [];
    WEEKLY_QUIZ_QUESTIONS.forEach((q) => {
      if (answers[q.id] === q.answer) {
        score += 1;
      } else {
        weakTopics.push(`${q.subject}: ${q.lesson}`);
      }
    });
    try {
      let saveResult = null;
      if (onSaveQuizResult) {
        saveResult = await onSaveQuizResult({
          score,
          total: WEEKLY_QUIZ_QUESTIONS.length,
          weakTopics,
          date: new Date().toISOString()
        });
      }
      setSaveNotice(saveResult?.message || 'تم تصحيح الاختبار.');
    } catch {
      setSaveNotice('تم تصحيح الاختبار، لكن تعذّر الاتصال لحفظ النتيجة. يمكنك المحاولة لاحقاً.');
    } finally {
      setSubmitted(true);
      setSaving(false);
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

      {saveNotice && <div className="status-banner" style={{ marginTop: '12px' }} role="status">{saveNotice}</div>}
      <div style={{ marginTop: '16px', display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        {!submitted ? (
          <button type="button" className="btn-primary" disabled={saving} onClick={handleSubmit}>{saving ? 'جارٍ التصحيح والحفظ...' : 'تصحيح الاختبار وحفظ النتيجة'}</button>
        ) : (
          <>
            <span className="badge">النتيجة: {scoreCount} من {WEEKLY_QUIZ_QUESTIONS.length}</span>
            <button type="button" className="btn-secondary" onClick={() => { setAnswers({}); setSubmitted(false); setSaveNotice(''); }}>
              إعادة المحاولة
            </button>
          </>
        )}
      </div>
    </div>
  );
}
