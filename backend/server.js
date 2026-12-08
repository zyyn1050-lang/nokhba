import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// مسار فحص جاهزية الخادم
app.get('/api/health', (req, res) => {
  res.json({
    platform: 'NOKHBA | نُخبة',
    tagline: 'تعلّم اليوم، وتفوّق غداً',
    status: 'ok',
    note: 'نقطة نهاية أساسية للخادم؛ يلزم ربط قاعدة بيانات دائمة وخدمة مصادقة للبيئة الإنتاجية.'
  });
});

// مسار استعلام الكتب من الذاكرة المبدئية
app.get('/api/books', (req, res) => {
  res.json({
    books: [
      {
        id: 'book-math-9',
        title: 'الرياضيات - الجزء الأول (المنهج اليمني)',
        grade: 'الصف التاسع الأساسي',
        subject: 'الرياضيات'
      }
    ]
  });
});

// نقطة ربط مستقبلية للمساعد الذكي عبر مفتاح بيئة خارجي
app.post('/api/ai/ask', async (req, res) => {
  const { prompt, subject } = req.body || {};
  if (!process.env.VITE_AI_API_KEY) {
    return res.status(503).json({
      configured: false,
      message: 'لم يتم ضبط مفتاح خدمة الذكاء الاصطناعي الخارجية في متغيرات البيئة بعد.'
    });
  }
  return res.json({
    configured: true,
    subject: subject || 'عام',
    reply: `تم استلام سؤالك (${prompt})؛ اربط مزود الذكاء الاصطناعي الخارجي هنا للحصول على رد حي.`
  });
});

app.listen(PORT, () => {
  console.log(`NOKHBA Backend API running on http://localhost:${PORT}`);
});
