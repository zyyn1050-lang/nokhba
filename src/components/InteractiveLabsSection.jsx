import React, { useMemo, useState } from 'react';
import {
  GRADE9_CHEMISTRY_EXPERIMENTS,
  GRADE9_CHEMISTRY_MATERIALS,
  getExperimentOutcome,
  getExperimentObservation
} from '../data/grade9ChemistryExperiments';

const INITIAL_EXPERIMENT = GRADE9_CHEMISTRY_EXPERIMENTS[0];

function outcomeColor(experiment, selectedIds) {
  if (experiment.id === 'indicators') return '#e9edf3';
  if (experiment.id === 'neutralization') return '#91c9a6';
  if (experiment.id === 'carbonate') return '#f0d9a6';
  if (experiment.id === 'acid-rain') return '#d58b9b';
  return '#bfe8f7';
}

function TestTube({ experiment, selectedIds, hasRun, isSupported }) {
  const liquid = hasRun && isSupported ? outcomeColor(experiment, selectedIds) : (experiment.id === 'indicators' ? '#e9edf3' : '#bfe8f7');
  const bubbles = hasRun && isSupported && ['carbonate', 'acid-rain'].includes(experiment.id);
  const indicatorId = selectedIds.find((id) => ['blueLitmus', 'redLitmus'].includes(id));
  const indicatorMaterial = indicatorId ? GRADE9_CHEMISTRY_MATERIALS[indicatorId] : null;
  const indicatorResultColor = !hasRun || !isSupported || !indicatorId
    ? indicatorMaterial?.color
    : selectedIds.includes('acid') && indicatorId === 'blueLitmus'
      ? '#e45a5a'
      : selectedIds.includes('base') && indicatorId === 'redLitmus'
        ? '#4f83e5'
        : indicatorMaterial.color;

  return (
    <div className="nokhba-tube-stage" aria-label="محاكاة مرئية لأنبوب الاختبار">
      <div className="nokhba-tube-glow" />
      <svg className="nokhba-test-tube" viewBox="0 0 180 270" role="img" aria-label="أنبوب اختبار افتراضي">
        <defs>
          <clipPath id="nokhba-tube-clip">
            <path d="M53 26 L127 26 L127 208 Q127 246 90 246 Q53 246 53 208 Z" />
          </clipPath>
          <linearGradient id="nokhba-glass" x1="0" x2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity=".76" />
            <stop offset="48%" stopColor="#d8eaf2" stopOpacity=".16" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity=".8" />
          </linearGradient>
        </defs>
        <path d="M48 20 L132 20 L132 208 Q132 251 90 251 Q48 251 48 208 Z" fill="url(#nokhba-glass)" stroke="#91a9b7" strokeWidth="4" />
        <g clipPath="url(#nokhba-tube-clip)">
          <rect x="50" y="92" width="80" height="160" fill={liquid} opacity=".88" className={hasRun && isSupported ? 'nokhba-liquid-change' : ''} />
          {indicatorMaterial && (
            <g>
              <rect x="84" y="112" width="12" height="104" rx="4" fill="#ffffff" opacity=".78" />
              <rect x="86" y="116" width="8" height="96" rx="3" fill={indicatorResultColor} className={hasRun && isSupported ? 'nokhba-liquid-change' : ''} />
            </g>
          )}
          {bubbles && [0, 1, 2, 3, 4].map((n) => (
            <circle key={n} cx={67 + n * 11} cy={205 - (n % 3) * 8} r={3 + (n % 2) * 2} fill="#ffffff" opacity=".85" className="nokhba-bubble" style={{ animationDelay: `${n * 0.22}s` }} />
          ))}
          {experiment.id === 'solution' && hasRun && isSupported && [0, 1, 2, 3, 4, 5, 6].map((n) => (
            <circle key={n} cx={62 + (n % 4) * 17} cy={135 + Math.floor(n / 4) * 20} r="2.2" fill="#ffffff" opacity=".8" />
          ))}
        </g>
        <path d="M59 35 L59 199 Q59 222 75 231" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity=".85" />
        <path d="M48 18 L132 18" stroke="#91a9b7" strokeWidth="5" strokeLinecap="round" />
        <path d="M137 255 L43 255" stroke="#a8bac4" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <div className="nokhba-tube-caption">{hasRun && isSupported ? 'نتيجة المحاكاة' : 'أنبوب الاختبار'}</div>
    </div>
  );
}

export default function InteractiveLabsSection() {
  const [activeExperimentId, setActiveExperimentId] = useState(INITIAL_EXPERIMENT.id);
  const [selectedIds, setSelectedIds] = useState([]);
  const [runState, setRunState] = useState('idle');

  const experiment = useMemo(
    () => GRADE9_CHEMISTRY_EXPERIMENTS.find((item) => item.id === activeExperimentId) || INITIAL_EXPERIMENT,
    [activeExperimentId]
  );
  const selectedMaterials = selectedIds.map((id) => GRADE9_CHEMISTRY_MATERIALS[id]).filter(Boolean);
  const outcome = runState === 'supported'
    ? 'supported'
    : runState === 'unsupported'
      ? 'unsupported'
      : 'idle';

  const chooseExperiment = (id) => {
    setActiveExperimentId(id);
    setSelectedIds([]);
    setRunState('idle');
  };

  const addMaterial = (id) => {
    setSelectedIds((previous) => previous.includes(id) ? previous : [...previous, id]);
    setRunState('idle');
  };

  const removeMaterial = (id) => {
    setSelectedIds((previous) => previous.filter((item) => item !== id));
    setRunState('idle');
  };

  const runExperiment = () => {
    if (!selectedIds.length) {
      setRunState('unsupported');
      return;
    }
    setRunState(getExperimentOutcome(experiment, selectedIds));
  };

  const replayExperiment = () => setRunState('idle');
  const emptyTube = () => {
    setSelectedIds([]);
    setRunState('idle');
  };

  return (
    <section className="nokhba-chem-lab" dir="rtl">
      <style>{`
        .nokhba-chem-lab{display:grid;gap:16px;color:#302735}
        .nokhba-lab-intro{margin:0;color:#6b6270;line-height:1.8;font-size:14px}
        .nokhba-experiment-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:9px}
        .nokhba-experiment-tab{border:1px solid #ead9e2;background:#fff;border-radius:13px;padding:11px 12px;text-align:right;min-height:68px;color:#443642;cursor:pointer;font:inherit}
        .nokhba-experiment-tab[aria-pressed="true"]{background:#f8eaf0;border:2px solid #a85578;color:#713d56;font-weight:800}
        .nokhba-experiment-tab small{display:block;font-size:11px;opacity:.72;margin-top:4px}
        .nokhba-lab-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(230px,.9fr);gap:14px;align-items:start}
        .nokhba-lab-panel{background:#fff;border:1px solid #eee2e8;border-radius:17px;padding:15px;min-width:0}
        .nokhba-material-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
        .nokhba-material{border:1px solid #e8e3e7;border-radius:12px;background:#fff;padding:10px 8px;display:flex;align-items:center;gap:9px;text-align:right;min-height:60px;cursor:pointer;font:inherit}
        .nokhba-material:disabled{opacity:.55;cursor:default}
        .nokhba-material-dot{width:22px;height:22px;border:1px solid #cbd5dc;border-radius:50%;flex:0 0 auto}
        .nokhba-material strong{display:block;font-size:12px}
        .nokhba-material small{display:block;color:#817783;font-size:11px;margin-top:2px}
        .nokhba-tube-stage{min-height:290px;border-radius:15px;background:linear-gradient(180deg,#fbf7fa,#f1eaf0);display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
        .nokhba-tube-glow{position:absolute;width:160px;height:160px;border-radius:50%;background:#fff;filter:blur(25px);opacity:.8}
        .nokhba-test-tube{position:relative;width:160px;height:250px;z-index:1}
        .nokhba-tube-caption{position:absolute;bottom:10px;font-size:12px;color:#7b6c78}
        .nokhba-selected{display:flex;gap:7px;flex-wrap:wrap;margin-top:12px}
        .nokhba-chip{border:1px solid #e5d6df;border-radius:999px;background:#fff;padding:6px 10px;font-size:12px;cursor:pointer}
        .nokhba-lab-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
        .nokhba-lab-actions button{font:inherit}
        .nokhba-result{border:1px solid #eadde5;border-radius:14px;padding:13px;margin-top:12px;background:#fff}
        .nokhba-result.unsupported{background:#fff8f1;border-color:#efd8bd}
        .nokhba-result h4{margin:0 0 7px;font-size:14px}
        .nokhba-result p{font-size:13px;line-height:1.8;margin:6px 0}
        .nokhba-equation{direction:ltr;text-align:center;font-weight:800;background:#f8f6f8;padding:10px;border-radius:10px;overflow-wrap:anywhere}
        .nokhba-source{font-size:11px;color:#7b7079;margin-top:8px}
        .nokhba-safety-note{font-size:12px;color:#76616e;background:#faf4f7;border-radius:12px;padding:10px 12px;line-height:1.7}
        .nokhba-liquid-change{animation:nokhba-color-in .65s ease both}
        .nokhba-bubble{animation:nokhba-rise 1.7s ease-in infinite}
        @keyframes nokhba-color-in{from{opacity:.1}to{opacity:.88}}
        @keyframes nokhba-rise{0%{transform:translateY(8px);opacity:0}35%{opacity:.9}100%{transform:translateY(-48px);opacity:0}}
        @media(max-width:680px){.nokhba-lab-grid{grid-template-columns:1fr}.nokhba-material-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.nokhba-tube-stage{min-height:260px}.nokhba-lab-panel{padding:12px}}
        @media(prefers-reduced-motion:reduce){.nokhba-liquid-change,.nokhba-bubble{animation:none}}
      `}</style>

      <div>
        <h2 className="section-title">المختبر الكيميائي الافتراضي</h2>
        <p className="nokhba-lab-intro">اختاري تجربة من منهج الصف التاسع، ثم اضغطي على المواد لإضافتها إلى أنبوب الاختبار. شاهدي النتيجة واقرئي المعادلة والتفسير.</p>
      </div>

      <div className="nokhba-experiment-list" aria-label="تجارب الصف التاسع">
        {GRADE9_CHEMISTRY_EXPERIMENTS.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className="nokhba-experiment-tab"
            aria-pressed={item.id === activeExperimentId}
            onClick={() => chooseExperiment(item.id)}
          >
            التجربة {index + 1}: {item.title}
            <small>{item.lesson}</small>
          </button>
        ))}
      </div>

      <div className="nokhba-lab-grid">
        <div className="nokhba-lab-panel">
          <h3 style={{ margin: '0 0 5px', fontSize: '16px' }}>مساحة التجربة</h3>
          <p className="nokhba-lab-intro">{experiment.objective}</p>
          <TestTube experiment={experiment} selectedIds={selectedIds} hasRun={outcome !== 'idle'} isSupported={outcome === 'supported'} />
          <div style={{ fontSize: '12px', color: '#746a73', marginTop: '10px' }}>المواد داخل الأنبوب:</div>
          <div className="nokhba-selected">
            {selectedMaterials.length ? selectedMaterials.map((material) => (
              <button key={material.id} type="button" className="nokhba-chip" onClick={() => removeMaterial(material.id)} aria-label={`إزالة ${material.name}`}>
                {material.name} ×
              </button>
            )) : <span style={{ fontSize: '12px', color: '#928893' }}>لم تتم إضافة مواد بعد.</span>}
          </div>
          <div className="nokhba-lab-actions">
            <button type="button" className="btn-primary" onClick={runExperiment}>ابدأ المحاكاة</button>
            <button type="button" className="btn-secondary" onClick={replayExperiment}>إعادة التجربة</button>
            <button type="button" className="btn-secondary" onClick={emptyTube}>تفريغ الأنبوب</button>
          </div>

          {outcome === 'unsupported' && (
            <div className="nokhba-result unsupported" role="status">
              <h4>هذه التجربة غير مدعومة بهذه المجموعة من المواد.</h4>
              <p>لم أعرض نتيجة أو تغيرًا بصريًا لأن هذا الاختيار ليس ضمن الحالات العلمية المحددة لهذه التجربة. راجعي المواد المطلوبة أو اختاري تجربة أخرى.</p>
            </div>
          )}

          {outcome === 'supported' && (
            <div className="nokhba-result" role="status">
              <h4>ماذا حدث؟</h4>
              <p>{getExperimentObservation(experiment, selectedIds)}</p>
              <h4 style={{ marginTop: '12px' }}>المعادلة أو التمثيل العلمي</h4>
              <div className="nokhba-equation">{experiment.equation}</div>
              <p>{experiment.equationNote}</p>
              <h4 style={{ marginTop: '12px' }}>التفسير</h4>
              <p>{experiment.explanation}</p>
              <div className="nokhba-source">{experiment.source} {experiment.page}.</div>
            </div>
          )}
        </div>

        <div className="nokhba-lab-panel">
          <h3 style={{ margin: '0 0 5px', fontSize: '16px' }}>اختاري المواد</h3>
          <p className="nokhba-lab-intro" style={{ marginBottom: '12px' }}>اضغطي على بطاقة المادة لإضافتها. يمكن إزالة أي مادة من قائمة الأنبوب.</p>
          <div className="nokhba-material-grid">
            {experiment.materials.map((id) => {
              const material = GRADE9_CHEMISTRY_MATERIALS[id];
              const selected = selectedIds.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  className="nokhba-material"
                  onClick={() => addMaterial(id)}
                  disabled={selected}
                  aria-pressed={selected}
                >
                  <span className="nokhba-material-dot" style={{ background: material.color }} />
                  <span>
                    <strong>{material.name}</strong>
                    <small>{material.formula}{selected ? ' · أُضيفت' : ' · اضغطي للإضافة'}</small>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="nokhba-safety-note" style={{ marginTop: '14px' }}>
            هذه محاكاة رقمية تعليمية فقط. ألوان البطاقات رموز للتمييز وليست ألوانًا حقيقية للمواد. لا تنفّذي التجارب بمواد حقيقية.
          </div>
          <div style={{ marginTop: '14px', borderTop: '1px solid #eee4ea', paddingTop: '12px' }}>
            <div style={{ fontSize: '12px', color: '#746a73', marginBottom: '5px' }}>مرجع التجربة</div>
            <strong style={{ fontSize: '13px' }}>{experiment.unit}</strong>
            <p style={{ fontSize: '12px', color: '#766c75', margin: '5px 0 0' }}>{experiment.lesson} · {experiment.page}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
