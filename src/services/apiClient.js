// لا تستخدم localhost في متصفح الزائر؛ اربط API عبر نفس النطاق أو VITE_API_BASE_URL عند نشر الخادم.
const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

export async function checkBackendHealth() {
  try {
    const res = await fetch(`${API_BASE}/api/health`);
    if (!res.ok) return { connected: false };
    const data = await res.json();
    return { connected: true, data };
  } catch {
    return { connected: false };
  }
}

export async function askAiBackend(prompt, subject) {
  try {
    const res = await fetch(`${API_BASE}/api/ai/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, subject })
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) return { configured: false, message: data?.message || 'خدمة المساعد غير متاحة حالياً.' };
    return data || { configured: false, message: 'استجابة غير صالحة من الخادم.' };
  } catch {
    return {
      configured: false,
      message: 'الخادم الخلفي غير متصل محلياً حالياً؛ يتم عرض الرد الإرشادي المبدئي.'
    };
  }
}
