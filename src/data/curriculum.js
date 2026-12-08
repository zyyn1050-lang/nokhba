export const STAGES = [
  {
    id: 'primary',
    name: 'المرحلة الابتدائية',
    grades: [
      'الصف الأول الابتدائي',
      'الصف الثاني الابتدائي',
      'الصف الثالث الابتدائي',
      'الصف الرابع الابتدائي',
      'الصف الخامس الابتدائي',
      'الصف السادس الابتدائي'
    ]
  },
  {
    id: 'preparatory',
    name: 'المرحلة الإعدادية',
    grades: [
      'الصف السابع الأساسي',
      'الصف الثامن الأساسي',
      'الصف التاسع الأساسي'
    ]
  },
  {
    id: 'secondary',
    name: 'المرحلة الثانوية',
    grades: [
      'الصف الأول الثانوي',
      'الصف الثاني الثانوي (علمي)',
      'الصف الثاني الثانوي (أدبي)',
      'الصف الثالث الثانوي (علمي)',
      'الصف الثالث الثانوي (أدبي)'
    ]
  }
];

export const SUBJECTS = [
  { id: 'math', name: 'الرياضيات', assistant: 'مساعد الرياضيات' },
  { id: 'science', name: 'العلوم والفيزياء والكيمياء', assistant: 'مساعد العلوم' },
  { id: 'biology', name: 'الأحياء', assistant: 'مساعد الأحياء' },
  { id: 'arabic', name: 'اللغة العربية', assistant: 'مساعد اللغة العربية' },
  { id: 'english', name: 'اللغة الإنجليزية', assistant: 'مساعد اللغة الإنجليزية' },
  { id: 'social', name: 'الدراسات الاجتماعية والتاريخ والجغرافيا', assistant: 'مساعد الدراسات الاجتماعية' },
  { id: 'islamic', name: 'التربية الإسلامية', assistant: 'مساعد التربية الإسلامية' }
];

export const YEMEN_SCHOOLS = [
  'مدارس النخبة النموذجية - صنعاء',
  'ثانوية جمال عبد الناصر - صنعاء',
  'مدارس الرشيد الحديثة - عدن',
  'مدارس السعيد - تعز',
  'مدارس الأوائل الأهلية - إب',
  'ثانوية الشهيد الزبيري - الحديدة',
  'مدارس المجد العلمية - المكلا',
  'مدارس الرواد النموذجية - ذمار'
];

export const SAMPLE_BOOKS = [
  {
    id: 'book-math-9',
    title: 'الرياضيات - الجزء الأول (المنهج اليمني)',
    stageId: 'preparatory',
    grade: 'الصف التاسع الأساسي',
    subjectId: 'math',
    subjectName: 'الرياضيات',
    chapters: [
      {
        title: 'الفصل الأول: المقادير الجبرية والمعادلات',
        pageStart: 1,
        content: 'في هذا الفصل يتعلم الطالب تحليل المقادير الجبرية وحل المعادلات الخطية والتربيعية وفق المنهج اليمني المعتمد، مع تطبيقات هندسية وحياتية.'
      },
      {
        title: 'الفصل الثاني: الهندسة والمضلعات',
        pageStart: 2,
        content: 'دراسة خصائص المثلثات والزوايا والمضلعات المنتظمة وحساب المساحات والمحيطات بطريقة تفاعلية.'
      },
      {
        title: 'الفصل الثالث: الإحصاء والاحتمالات',
        pageStart: 3,
        content: 'تمثيل البيانات الإحصائية وحساب المتوسط الحسابي والاحتمالات البسيطة.'
      }
    ],
    pages: [
      'صفحة 1: مقدمة في المعادلات الجبرية — مثال تطبيقي: إذا كان 2س + 6 = 16 فإن س = 5.',
      'صفحة 2: الهندسة المستوية — مجموع قياسات زوايا المثلث الداخلة يساوي 180 درجة.',
      'صفحة 3: الاحتمالات — احتمال وقوع حدث مؤكد يساوي 1، واحتمال الحدث المستحيل يساوي 0.'
    ]
  },
  {
    id: 'book-sci-7',
    title: 'العلوم والبيئة - الصف السابع الأساسي',
    stageId: 'preparatory',
    grade: 'الصف السابع الأساسي',
    subjectId: 'science',
    subjectName: 'العلوم والفيزياء والكيمياء',
    chapters: [
      {
        title: 'الفصل الأول: المادة وتغيراتها',
        pageStart: 1,
        content: 'التفرقة بين التغير الفيزيائي والتغير الكيميائي والتعرف على العناصر والمركبات.'
      },
      {
        title: 'الفصل الثاني: الخلية والكائنات الحية',
        pageStart: 2,
        content: 'مكونات الخلية النباتية والحيوانية ووظائف العضيات الأساسية.'
      }
    ],
    pages: [
      'صفحة 1: حالات المادة الثلاث (الصلبة، السائلة، الغازية) وكيفية انتقال الحرارة.',
      'صفحة 2: الخلية وحدة البناء والوظيفة في الكائنات الحية؛ تحتوي الخلية النباتية على جدار خلوي وبلاستيدات خضراء.'
    ]
  },
  {
    id: 'book-eng-12',
    title: 'English Course for Yemen - Grade 12',
    stageId: 'secondary',
    grade: 'الصف الثالث الثانوي (علمي)',
    subjectId: 'english',
    subjectName: 'اللغة الإنجليزية',
    chapters: [
      {
        title: 'Unit 1: Reading Comprehension & Vocabulary',
        pageStart: 1,
        content: 'Academic reading passages, context clues, and key vocabulary for secondary students.'
      },
      {
        title: 'Unit 2: Grammar & Sentence Structure',
        pageStart: 2,
        content: 'Tenses, conditionals, and structured sentence building.'
      }
    ],
    pages: [
      'Page 1: "Consistent daily study builds lasting academic excellence." Key words: consistent, excellence, achieve.',
      'Page 2: Practice forming clear sentences and reviewing past vs. present perfect forms.'
    ]
  }
];

export const WEEKLY_QUIZ_QUESTIONS = [
  {
    id: 'q1',
    type: 'mcq',
    subject: 'الرياضيات',
    lesson: 'المعادلات الخطية',
    question: 'ما قيمة (س) في المعادلة: 3س - 9 = 12 ؟',
    options: ['س = 5', 'س = 7', 'س = 3', 'س = 9'],
    answer: 'س = 7',
    explanation: 'بإضافة 9 إلى الطرفين نحصل على 3س = 21، ثم بالقسمة على 3 نجد أن س = 7.'
  },
  {
    id: 'q2',
    type: 'tf',
    subject: 'العلوم',
    lesson: 'الخلية النباتية',
    question: 'تتميز الخلية النباتية بوجود الجدار الخلوي والبلاستيدات الخضراء. (صح / خطأ)',
    options: ['صح', 'خطأ'],
    answer: 'صح',
    explanation: 'العبارة صحيحة؛ الجدار الخلوي يعطي الخلية شكلاً ثابتاً والبلاستيدات مسؤولة عن البناء الضوئي.'
  },
  {
    id: 'q3',
    type: 'fill',
    subject: 'اللغة العربية',
    lesson: 'الجملة الاسمية',
    question: 'أكمل الفراغ: المبتدأ والخبر مرفوعان دائماً، فإذا كانا جمع مذكر سالم يُرفعان بـ ........',
    options: ['الواو', 'الألف', 'الضمة'],
    answer: 'الواو',
    explanation: 'جمع المذكر السالم يُرفع بالواو نيابة عن الضمة.'
  }
];

export const LEVELS_CONFIG = [
  { name: 'مبتدئ', minPoints: 0 },
  { name: 'مجتهد', minPoints: 150 },
  { name: 'متفوق', minPoints: 350 },
  { name: 'عبقري', minPoints: 650 },
  { name: 'أسطورة العلم', minPoints: 1000 }
];
