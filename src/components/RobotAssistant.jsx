import React from 'react';

export default function RobotAssistant({ message, mood = 'ترحيبي', onAskAi }) {
  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
      <img
        src="/assets/nokhba-robot.svg"
        alt="روبوت نُخبة الذكي"
        style={{ width: '92px', height: '92px', flexShrink: 0 }}
      />
      <div style={{ flex: 1, minWidth: '220px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <span className="badge">روبوت نُخبة الذكي</span>
          <span className="badge badge-dark">{mood}</span>
        </div>
        <p style={{ fontSize: '14px', color: '#111827', marginBottom: '10px' }}>
          {message || 'أهلاً بك في منصة NOKHBA | نُخبة! اسألني عن دروس المنهج اليمني أو اطلب خطة مراجعة سريعة.'}
        </p>
        {onAskAi && (
          <button type="button" className="btn-primary" onClick={onAskAi}>
            تحدث مع المساعد الذكي الآن
          </button>
        )}
      </div>
    </div>
  );
}
