// محاكاة تعليمية افتراضية فقط. لا تمثل تعليمات لإجراء تجارب حقيقية.
export const GRADE9_CHEMISTRY_MATERIALS = {
  water: { id: 'water', name: 'ماء', formula: 'H₂O', color: '#bfe8f7', kind: 'liquid' },
  salt: { id: 'salt', name: 'ملح الطعام', formula: 'NaCl', color: '#f4f4f5', kind: 'solid' },
  acid: { id: 'acid', name: 'محلول حمضي (نموذج)', formula: 'H⁺', color: '#f5b7b1', kind: 'liquid' },
  base: { id: 'base', name: 'محلول قاعدي (نموذج)', formula: 'OH⁻', color: '#b8e0c2', kind: 'liquid' },
  neutral: { id: 'neutral', name: 'محلول متعادل (نموذج)', formula: 'pH ≈ 7', color: '#d7e8f4', kind: 'liquid' },
  blueLitmus: { id: 'blueLitmus', name: 'ورقة تباع الشمس الزرقاء', formula: 'دليل', color: '#4f83e5', kind: 'indicator' },
  redLitmus: { id: 'redLitmus', name: 'ورقة تباع الشمس الحمراء', formula: 'دليل', color: '#e45a5a', kind: 'indicator' },
  universalIndicator: { id: 'universalIndicator', name: 'دليل لوني عام', formula: 'دليل pH', color: '#9b78d1', kind: 'indicator' },
  vinegar: { id: 'vinegar', name: 'حمض الخليك (نموذج)', formula: 'CH₃COOH', color: '#f3d58b', kind: 'liquid' },
  carbonate: { id: 'carbonate', name: 'كربونات الكالسيوم', formula: 'CaCO₃', color: '#f0eee8', kind: 'solid' },
  sulfurDioxide: { id: 'sulfurDioxide', name: 'ثاني أكسيد الكبريت (نموذج غازي)', formula: 'SO₂', color: '#d7d4c7', kind: 'gas' }
};

export const GRADE9_CHEMISTRY_EXPERIMENTS = [
  {
    id: 'solution',
    title: 'ذوبان الملح في الماء',
    unit: 'الوحدة الأولى: المحاليل وطرق تحضيرها',
    lesson: 'المحلول ومكوناته',
    page: '8 وما بعدها',
    objective: 'تمييز المذاب والمذيب وفهم تكوّن المحلول المتجانس.',
    materials: ['water', 'salt'],
    supported: [['water', 'salt']],
    visual: { type: 'dissolve', liquid: '#bfe8f7' },
    equation: 'NaCl(s) → Na⁺(aq) + Cl⁻(aq)',
    equationNote: 'تمثيل مبسط لتفكك الملح في الماء؛ هذه عملية ذوبان وليست تكوّن مركب جديد.',
    observation: 'تختفي بلورات الملح تدريجيًا في النموذج ويتكوّن محلول متجانس شفاف.',
    explanation: 'الماء هو المذيب والملح هو المذاب. تنتشر الأيونات في الماء، لذلك يبدو المحلول متجانسًا.',
    source: 'كتاب العلوم للصف التاسع، الجزء الأول، الوحدة الأولى: المحاليل وطرق تحضيرها.'
  },
  {
    id: 'indicators',
    title: 'تمييز الحمض والقاعدة بالدليل',
    unit: 'الوحدة الثانية: الحموض والقواعد',
    lesson: 'أهمية وصفات الحموض والقواعد',
    page: '22 وما بعدها',
    objective: 'ملاحظة أن الأدلة اللونية تتغير بحسب طبيعة الوسط.',
    materials: ['acid', 'base', 'neutral', 'blueLitmus', 'redLitmus'],
    supported: [
      ['acid', 'blueLitmus'],
      ['acid', 'redLitmus'],
      ['base', 'redLitmus'],
      ['base', 'blueLitmus'],
      ['neutral', 'blueLitmus'],
      ['neutral', 'redLitmus']
    ],
    visual: { type: 'indicator', liquid: '#e9edf3' },
    equation: 'لا توجد معادلة تفاعل كلية هنا؛ الدليل يغيّر لونه بحسب الوسط.',
    equationNote: 'التغير اللوني ملاحظة باستخدام دليل، وليس دليلًا على تكوّن مادة جديدة.',
    observation: 'في النموذج: الحمض يحوّل الدليل الأزرق إلى أحمر، والقاعدة تحوّل الدليل الأحمر إلى أزرق، والوسط المتعادل لا يغيّر لون ورقة تباع الشمس.',
    explanation: 'تُستخدم الأدلة للتمييز بين الأوساط الحمضية والقاعدية والمتعادلة. لون بطاقة المادة مجرد رمز للواجهة، وليس لون المحلول الحقيقي.',
    source: 'كتاب العلوم للصف التاسع، الجزء الأول، الوحدة الثانية: الحموض والقواعد.'
  },
  {
    id: 'neutralization',
    title: 'تعادل حمض مع قاعدة',
    unit: 'الوحدة الثالثة: دور التفاعلات الكيميائية للحموض والقواعد في حياتنا',
    lesson: 'تفاعل الحموض والقواعد',
    page: '49 وما بعدها',
    objective: 'فهم التعادل ونواتجه بصورة مرئية.',
    materials: ['acid', 'base', 'universalIndicator'],
    supported: [['acid', 'base', 'universalIndicator']],
    visual: { type: 'neutralize', liquid: '#8fc9a8' },
    equation: 'HCl + NaOH → NaCl + H₂O',
    equationNote: 'معادلة نموذجية موزونة لتفاعل حمض الهيدروكلوريك مع هيدروكسيد الصوديوم.',
    observation: 'يتجه لون الدليل في المحاكاة نحو لون الوسط المتعادل بعد اكتمال النموذج.',
    explanation: 'تتحد أيونات الهيدروجين من الحمض مع أيونات الهيدروكسيد من القاعدة لتكوين الماء، ويتكوّن الملح من الأيونات المتبقية.',
    source: 'كتاب العلوم للصف التاسع، الجزء الأول، الوحدة الثالثة، الدرس الأول: تفاعل الحموض والقواعد.'
  },
  {
    id: 'carbonate',
    title: 'تأثير الحمض في كربونات الكالسيوم',
    unit: 'الوحدة الثالثة: دور التفاعلات الكيميائية للحموض والقواعد في حياتنا',
    lesson: 'أثر الحموض في أملاح الفلزات',
    page: '55 وما بعدها',
    objective: 'التعرف على انطلاق غاز عند تفاعل حمض مع كربونات.',
    materials: ['vinegar', 'carbonate'],
    supported: [['vinegar', 'carbonate']],
    visual: { type: 'bubbles', liquid: '#f4e7c2' },
    equation: '2CH₃COOH + CaCO₃ → Ca(CH₃COO)₂ + CO₂ + H₂O',
    equationNote: 'معادلة نموذجية موزونة لتفاعل حمض الخليك مع كربونات الكالسيوم.',
    observation: 'تظهر فقاعات في الوعاء تمثل غاز ثاني أكسيد الكربون الناتج في النموذج.',
    explanation: 'تتفاعل الحموض مع بعض أملاح الكربونات، وينتج ملح وماء وغاز ثاني أكسيد الكربون. الفقاعات تمثيل بصري للغاز.',
    source: 'كتاب العلوم للصف التاسع، الجزء الأول، الوحدة الثالثة، الدرس الثاني: أثر الحموض في أملاح الفلزات.'
  },
  {
    id: 'acid-rain',
    title: 'نموذج تكوّن المطر الحمضي',
    unit: 'الوحدة الثالثة: دور التفاعلات الكيميائية للحموض والقواعد في حياتنا',
    lesson: 'المطر الحمضي',
    page: '61 وما بعدها',
    objective: 'فهم كيف تسهم بعض أكاسيد الكبريت في تكوّن أمطار حمضية.',
    materials: ['sulfurDioxide', 'water', 'universalIndicator'],
    supported: [['sulfurDioxide', 'water', 'universalIndicator']],
    visual: { type: 'acid-rain', liquid: '#e6c5cf' },
    equation: 'SO₂ + H₂O ⇌ H₂SO₃',
    equationNote: 'تمثيل مبسط لتكوّن حمض الكبريتوز في الماء؛ المطر الحمضي الحقيقي قد يتضمن أحماضًا أخرى أيضًا.',
    observation: 'يتحول لون الدليل في المحاكاة إلى لون يدل على وسط حمضي.',
    explanation: 'يمكن أن تذوب بعض أكاسيد الكبريت في ماء السحب فتكوّن أحماضًا. يوضح النموذج الفكرة ولا يمثل جميع التفاعلات الجوية المعقدة.',
    source: 'كتاب العلوم للصف التاسع، الجزء الأول، الوحدة الثالثة، الدرس الثالث: المطر الحمضي.'
  }
];

export function getExperimentOutcome(experiment, selectedIds) {
  const chosen = [...selectedIds].sort();
  const supported = experiment.supported.some((combination) => {
    const expected = [...combination].sort();
    return expected.length === chosen.length && expected.every((id, index) => id === chosen[index]);
  });
  return supported ? 'supported' : 'unsupported';
}

export function getExperimentObservation(experiment, selectedIds) {
  if (experiment.id !== 'indicators') return experiment.observation;
  const chosen = new Set(selectedIds);
  if (chosen.has('acid') && chosen.has('blueLitmus')) {
    return 'يتحول لون ورقة تباع الشمس الزرقاء إلى الأحمر في الوسط الحمضي.';
  }
  if (chosen.has('acid') && chosen.has('redLitmus')) {
    return 'تبقى ورقة تباع الشمس الحمراء حمراء في الوسط الحمضي.';
  }
  if (chosen.has('base') && chosen.has('redLitmus')) {
    return 'يتحول لون ورقة تباع الشمس الحمراء إلى الأزرق في الوسط القاعدي.';
  }
  if (chosen.has('base') && chosen.has('blueLitmus')) {
    return 'تبقى ورقة تباع الشمس الزرقاء زرقاء في الوسط القاعدي.';
  }
  if (chosen.has('neutral') && chosen.has('blueLitmus')) {
    return 'لا يتغير لون ورقة تباع الشمس الزرقاء في الوسط المتعادل.';
  }
  if (chosen.has('neutral') && chosen.has('redLitmus')) {
    return 'لا يتغير لون ورقة تباع الشمس الحمراء في الوسط المتعادل.';
  }
  return experiment.observation;
}
