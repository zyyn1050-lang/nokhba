import React, { useState } from 'react';

export default function InteractiveLabsSection({ onAwardPoints }) {
  const [activeLab, setActiveLab] = useState('science');
  // Science lab state
  const [acidAdded, setAcidAdded] = useState(false);
  const [heated, setHeated] = useState(false);
  // Math lab state
  const [triangleBase, setTriangleBase] = useState(10);
  const [triangleHeight, setTriangleHeight] = useState(6);
  // Arabic sentence builder state
  const wordsPool = ['يتفوّق', 'الطالبُ', 'المجتهدُ', 'في', 'الاختبار'];
  const [selectedWords, setSelectedWords] = useState([]);
  const [labFeedback, setLabFeedback] = useState('');

  const triangleArea = (Number(triangleBase) * Number(triangleHeight)) / 2;

  const checkScienceLab = () => {
    if (acidAdded && heated) {
      setLabFeedback('ممتاز! تفاعل المحلول مع التسخين أظهر تغيراً واضحاً وتم تسجيل النتيجة (+25 نقطة).');
      if (onAwardPoints) onAwardPoints(25, 'إتمام تجربة علمية تفاعلية');
    } else {
      setLabFeedback('جرّب إضافة المحلول وتفعيل التسخين أولاً لمشاهدة النتيجة الكاملة.');
    }
  };

  const toggleWord = (w) => {
    setSelectedWords((prev) => (prev.includes(w) ? prev.filter((x) => x !== w) : [...prev, w]));
  };

  const checkArabicSentence = () => {
    const built = selectedWords.join(' ');
    const target = 'يتفوّق الطالبُ المجتهدُ في الاختبار';
    if (built === target) {
      setLabFeedback('أحسنت! الجملة الفعلية صحيحة نحوياً وإملائياً (+20 نقطة).');
      if (onAwardPoints) onAwardPoints(20, 'إتمام نشاط اللغة العربية التفاعلي');
    } else {
      setLabFeedback(`الجملة الحالية: "${built || 'فارغة'}" — الترتيب الصحيح يبدأ بالفعل "يتفوّق" متبوعاً بالفاعل والنعت.`);
    }
  };

  return (
    <div>
      <h2 className="section-title">الأنشطة والتجارب التفاعلية</h2>
      <p className="section-sub">
        مختبرات وتدريبات تفاعلية للعلوم والرياضيات واللغة العربية مع تصحيح فوري وشرح للأخطاء.
      </p>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '18px' }}>
        <button type="button" className={activeLab === 'science' ? 'btn-primary' : 'btn-secondary'} onClick={() => { setActiveLab('science'); setLabFeedback(''); }}>
          مختبر العلوم والتجارب
        </button>
        <button type="button" className={activeLab === 'math' ? 'btn-primary' : 'btn-secondary'} onClick={() => { setActiveLab('math'); setLabFeedback(''); }}>
          مختبر الهندسة والرياضيات
        </button>
        <button type="button" className={activeLab === 'arabic' ? 'btn-primary' : 'btn-secondary'} onClick={() => { setActiveLab('arabic'); setLabFeedback(''); }}>
          نشاط اللغة العربية التفاعلي
        </button>
      </div>

      {activeLab === 'science' && (
        <div className="card">
          <h3 style={{ fontSize: '17px', fontWeight: 800, marginBottom: '8px' }}>تجربة المحاليل والتسخين الافتراضية</h3>
          <p style={{ fontSize: '14px', color: '#4B5563', marginBottom: '14px' }}>
            التعليمات: فعّل إضافة المحلول الكاشف ثم شغّل مصدر الحرارة لمراقبة تغير حالة التجربة.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '14px' }}>
            <button type="button" className={acidAdded ? 'btn-primary' : 'btn-secondary'} onClick={() => setAcidAdded(!acidAdded)}>
              {acidAdded ? 'تمت إضافة الكاشف ✓' : 'إضافة الكاشف إلى القارورة'}
            </button>
            <button type="button" className={heated ? 'btn-primary' : 'btn-secondary'} onClick={() => setHeated(!heated)}>
              {heated ? 'التسخين قيد التشغيل ✓' : 'تشغيل التسخين'}
            </button>
            <button type="button" className="btn-primary" onClick={checkScienceLab}>
              تحقق من النتيجة
            </button>
          </div>
          <div className="status-banner">
            حالة القارورة: {acidAdded ? 'محتوية على الكاشف' : 'فارغة مبدئياً'} | الحرارة: {heated ? 'مرتفعة' : 'عادية'}
          </div>
        </div>
      )}

      {activeLab === 'math' && (
        <div className="card">
          <h3 style={{ fontSize: '17px', fontWeight: 800, marginBottom: '8px' }}>حساب مساحة المثلث وتغيير الأبعاد</h3>
          <p style={{ fontSize: '14px', color: '#4B5563', marginBottom: '14px' }}>
            القاعدة القانونية: مساحة المثلث = (القاعدة × الارتفاع) ÷ 2. غيّر القيم وراقب النتيجة.
          </p>
          <div className="grid-2" style={{ marginBottom: '14px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 700 }}>طول القاعدة (سم): {triangleBase}</label>
              <input type="range" min="2" max="24" value={triangleBase} onChange={(e) => setTriangleBase(e.target.value)} style={{ width: '100%' }} />
            </div>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 700 }}>الارتفاع (سم): {triangleHeight}</label>
              <input type="range" min="2" max="20" value={triangleHeight} onChange={(e) => setTriangleHeight(e.target.value)} style={{ width: '100%' }} />
            </div>
          </div>
          <div className="status-banner">
            المساحة المحسوبة: <strong>{triangleArea} سم²</strong> (خطوات الحل: ({triangleBase} × {triangleHeight}) ÷ 2 = {triangleArea})
          </div>
        </div>
      )}

      {activeLab === 'arabic' && (
        <div className="card">
          <h3 style={{ fontSize: '17px', fontWeight: 800, marginBottom: '8px' }}>تكوين الجملة الفعلية الصحيحة</h3>
          <p style={{ fontSize: '14px', color: '#4B5563', marginBottom: '12px' }}>
            اضغط على الكلمات بالترتيب الصحيح لتكوين جملة مفيدة:
          </p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
            {wordsPool.map((w) => (
              <button key={w} type="button" className={selectedWords.includes(w) ? 'btn-primary' : 'btn-secondary'} onClick={() => toggleWord(w)}>
                {w}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="btn-primary" onClick={checkArabicSentence}>تصحيح الجملة</button>
            <button type="button" className="btn-secondary" onClick={() => { setSelectedWords([]); setLabFeedback(''); }}>إعادة ضبط</button>
          </div>
        </div>
      )}

      {labFeedback && (
        <div className="status-banner" style={{ marginTop: '14px', borderColor: '#6D28D9' }}>
          {labFeedback}
        </div>
      )}
    </div>
  );
}
