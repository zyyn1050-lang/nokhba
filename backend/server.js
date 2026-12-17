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

// مسار استعلام الكتب التجريبي معطل حتى ربطه بمكتبة الكتب الخاصة في Supabase.
// لا نعيد بيانات كتب ثابتة قد توحي بأنها مكتبة فعلية.
app.get('/api/books', (_req, res) => {
  res.status(503).json({ available: false, message: 'خدمة الكتب تُدار حالياً من المكتبة المرتبطة بقاعدة البيانات.' });
});

// لا نعلن أن المساعد الذكي يعمل قبل ربط مزود فعلي والتحقق من مفاتيحه على الخادم.
// يجب استخدام متغير سري مثل AI_PROVIDER_API_KEY فقط بعد تنفيذ تكامل مزود موثوق.
app.post('/api/ai/ask', (_req, res) => {
  res.status(503).json({
    configured: false,
    message: 'المساعد الذكي قيد الربط. لم يتم تفعيل توليد الإجابات بعد.'
  });
});

app.listen(PORT, () => {
  console.log(`NOKHBA Backend API running on http://localhost:${PORT}`);
});
