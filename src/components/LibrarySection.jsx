import React, { useMemo, useState } from 'react';

const RESOURCES = [
  {
    id: 'official-grade9-2025',
    title: 'الكتب المدرسية المعتمدة للصف التاسع',
    subject: 'جميع المواد',
    kind: 'books',
    year: '2025',
    official: true,
    description: 'رابط الإعلان الرسمي عن حزمة كتب الصف التاسع للعام الدراسي 2025 عبر قناة الكتب الدراسية اليمنية.',
    url: 'https://t.me/yemeneducation2/41973?single',
    source: 'قناة الكتب الدراسية اليمنية'
  },
  {
    id: 'math-models-2025',
    title: 'جميع نماذج الرياضيات للصف التاسع',
    subject: 'الرياضيات',
    kind: 'exams',
    year: '2025',
    description: 'نماذج مراجعة واختبارات منشورة للصف التاسع.',
    url: 'https://t.me/yemeneducation2/40815',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'math-laws-2025',
    title: 'ملخص قوانين وتعريفات الرياضيات',
    subject: 'الرياضيات',
    kind: 'summaries',
    year: '2025',
    description: 'ملخص للقوانين والتعريفات الرياضية.',
    url: 'https://t.me/yemeneducation2/40816',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'math-complete-2025',
    title: 'ملزمة الرياضيات ونماذج وزارية محلولة',
    subject: 'الرياضيات',
    kind: 'summaries',
    year: '2025',
    description: 'تتضمن تلخيص الدروس وحلول الوحدات وتدريبات وأسئلة لكل درس.',
    url: 'https://t.me/yemeneducation2/40817',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'math-alt-summary-2025',
    title: 'ملخص الطيار في الرياضيات',
    subject: 'الرياضيات',
    kind: 'summaries',
    year: '2025',
    description: 'ملخص إضافي للمراجعة، راجعي مطابقته للطبعة الدراسية قبل الاعتماد عليه.',
    url: 'https://t.me/yemeneducation2/40821',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'arabic-bank-2024',
    title: 'بنك أسئلة اللغة العربية',
    subject: 'اللغة العربية',
    kind: 'questions',
    year: '2024',
    description: 'بنك أسئلة منشور للصف التاسع للعام الدراسي 2023–2024.',
    url: 'https://t.me/yemeneducation2/33855',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'science-test-2024',
    title: 'اختبار تجريبي في العلوم بنظام الأتمتة',
    subject: 'العلوم',
    kind: 'exams',
    year: '2024',
    description: 'نموذج اختبار تجريبي منشور للصف التاسع.',
    url: 'https://t.me/yemeneducation2/33857',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'quran-yaseen-2024',
    title: 'ملخص القرآن الكريم: سورة يس',
    subject: 'التربية الإسلامية',
    kind: 'summaries',
    year: '2024',
    description: 'ملخص تفسير وتجويد منشور للصف التاسع.',
    url: 'https://t.me/yemeneducation2/33858',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'quran-luqman-2024',
    title: 'ملخص القرآن الكريم: سورة لقمان',
    subject: 'التربية الإسلامية',
    kind: 'summaries',
    year: '2024',
    description: 'ملخص مبسط لتفسير سورة لقمان.',
    url: 'https://t.me/yemeneducation2/33871',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'quran-auto-2024',
    title: 'نماذج اختبار القرآن الكريم مع الإجابات',
    subject: 'التربية الإسلامية',
    kind: 'exams',
    year: '2024',
    description: 'نموذج أتمتة منشور مع الإجابات.',
    url: 'https://t.me/yemeneducation2/33872',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'islamic-part1-2025',
    title: 'نماذج اختبار التربية الإسلامية: الجزء الأول',
    subject: 'التربية الإسلامية',
    kind: 'exams',
    year: '2025',
    description: 'نماذج مراجعة منشورة للصف التاسع.',
    url: 'https://t.me/yemeneducation2/40563',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'islamic-part2-2025',
    title: 'نماذج محلولة للتربية الإسلامية: الجزء الثاني',
    subject: 'التربية الإسلامية',
    kind: 'exams',
    year: '2025',
    description: 'نماذج محلولة منشورة للصف التاسع.',
    url: 'https://t.me/yemeneducation2/40564',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'islamic-bank-2025',
    title: 'بنك أسئلة التربية الإسلامية',
    subject: 'التربية الإسلامية',
    kind: 'questions',
    year: '2025',
    description: 'نماذج أسئلة محلولة للمراجعة.',
    url: 'https://t.me/yemeneducation2/40565',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'english-summary1-2024',
    title: 'ملخص اللغة الإنجليزية: الجزء الأول',
    subject: 'اللغة الإنجليزية',
    kind: 'summaries',
    year: '2024',
    description: 'ملخص مراجعة منشور للصف التاسع.',
    url: 'https://t.me/yemeneducation2/36881',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'english-summary2-2024',
    title: 'ملخص اللغة الإنجليزية: الجزء الثاني',
    subject: 'اللغة الإنجليزية',
    kind: 'summaries',
    year: '2024',
    description: 'استكمال ملخص مراجعة اللغة الإنجليزية.',
    url: 'https://t.me/yemeneducation2/36882',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'english-models-2024',
    title: '10 نماذج وزارية في اللغة الإنجليزية مع الحل',
    subject: 'اللغة الإنجليزية',
    kind: 'exams',
    year: '2024',
    description: 'نماذج مراجعة وزارية منشورة مع الحلول.',
    url: 'https://t.me/yemeneducation2/36883',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'english-bank-2024',
    title: 'بنك أسئلة اللغة الإنجليزية: 180 سؤالاً',
    subject: 'اللغة الإنجليزية',
    kind: 'questions',
    year: '2024',
    description: 'بنك أسئلة بنظام الأتمتة كما ورد في إعلان القناة.',
    url: 'https://t.me/yemeneducation2/36884',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'science-review-2024',
    title: 'ملخص العلوم وأسئلة وزارية',
    subject: 'العلوم',
    kind: 'summaries',
    year: '2024',
    description: 'ملخص مراجعة مع أسئلة وزارية منشور للصف التاسع.',
    url: 'https://t.me/yemeneducation2/37088',
    source: 'القناة التعليمية اليمنية'
  },
  {
    id: 'science-bank-2024',
    title: 'بنك أسئلة العلوم الوزارية',
    subject: 'العلوم',
    kind: 'questions',
    year: '2024',
    description: 'بنك أسئلة منشور لمراجعة مادة العلوم.',
    url: 'https://t.me/yemeneducation2/37090',
    source: 'القناة التعليمية اليمنية'
  }
];

const FILTERS = [
  { id: 'all', label: 'الكل' },
  { id: 'books', label: 'الكتب' },
  { id: 'summaries', label: 'الملازم والملخصات' },
  { id: 'exams', label: 'الاختبارات' },
  { id: 'questions', label: 'بنوك الأسئلة' }
];

export default function LibrarySection() {
  const [filter, setFilter] = useState('all');
  const [subject, setSubject] = useState('all');
  const [query, setQuery] = useState('');

  const subjects = useMemo(() => ['all', ...new Set(RESOURCES.map((item) => item.subject))], []);
  const visibleResources = RESOURCES.filter((item) => {
    const matchesKind = filter === 'all' || item.kind === filter;
    const matchesSubject = subject === 'all' || item.subject === subject;
    const text = `${item.title} ${item.subject} ${item.description}`.toLowerCase();
    return matchesKind && matchesSubject && text.includes(query.trim().toLowerCase());
  });

  return (
    <section>
      <h2 className="section-title">مكتبة الصف التاسع الأساسي</h2>
      <p className="section-sub">
        الكتب والمراجعات والاختبارات والأسئلة التي عُثر على روابطها في القنوات التعليمية اليمنية.
      </p>

      <div className="status-banner" style={{ marginBottom: '16px' }}>
        الكتب المدرسية المعتمدة للعام 2025 متاحة عبر رابط المصدر الرسمي. بقية المواد روابط منشورات تعليمية، وبعضها من أعوام سابقة؛ تحققي من مطابقتها للمنهج الحالي قبل المذاكرة منها. لا نستضيف نسخاً من الملفات هنا، بل نفتح منشورات المصدر الأصلي.
      </div>

      <div className="card" style={{ marginBottom: '18px', border: '1px solid #D8C4F2' }}>
        <span className="badge">المصدر الرسمي للكتب</span>
        <h3 style={{ margin: '10px 0 6px', fontWeight: 800 }}>كتب الصف التاسع المعتمدة – 2025م</h3>
        <p style={{ color: '#4B5563', fontSize: '13px', marginBottom: '12px' }}>
          إعلان الإدارة العامة للتعليم الإلكتروني عن توفر المناهج الدراسية المعتمدة عبر قناة الكتب الدراسية اليمنية.
        </p>
        <a className="btn-primary" href="https://t.me/yemeneducation2/41973?single" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', textDecoration: 'none' }}>
          فتح كتب الصف التاسع في تيليجرام
        </a>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
        {FILTERS.map((item) => (
          <button key={item.id} type="button" className={filter === item.id ? 'btn-primary' : 'btn-secondary'} onClick={() => setFilter(item.id)}>
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '18px' }}>
        <select className="input-field" value={subject} onChange={(event) => setSubject(event.target.value)} style={{ maxWidth: '240px' }}>
          <option value="all">جميع المواد</option>
          {subjects.filter((item) => item !== 'all').map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <input className="input-field" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن كتاب أو ملزمة أو اختبار..." style={{ flex: '1', minWidth: '220px' }} />
      </div>

      <p style={{ color: '#6B7280', fontSize: '13px', marginBottom: '12px' }}>عدد الموارد المدرجة: {visibleResources.length}</p>
      {visibleResources.length ? (
        <div className="grid-3">
          {visibleResources.map((item) => (
            <article className="card" key={item.id} style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                <span className="badge">{item.subject}</span>
                <span className="badge badge-dark">{item.year}</span>
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: 800 }}>{item.title}</h3>
              <p style={{ fontSize: '13px', color: '#4B5563', flex: 1 }}>{item.description}</p>
              <small style={{ color: '#6B7280' }}>المصدر: {item.source}</small>
              <a className="btn-secondary" href={item.url} target="_blank" rel="noopener noreferrer" style={{ textAlign: 'center', textDecoration: 'none' }}>
                فتح المنشور والملف
              </a>
            </article>
          ))}
        </div>
      ) : (
        <div className="status-banner">لا توجد نتائج تطابق البحث الحالي.</div>
      )}
    </section>
  );
}
