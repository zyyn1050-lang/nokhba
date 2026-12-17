const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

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

export async function askAiBackend(prompt, subject, mode = 'شرح مبسط') {
  try {
    const res = await fetch(`${API_BASE}/api/ai/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, subject, mode })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { configured: false, message: data.message || 'خدمة المساعد الذكي غير متاحة حالياً.' };
    return data;
  } catch {
    return {
      configured: false,
      message: 'خدمة المساعد الذكي غير متصلة حالياً. لم يتم إنشاء إجابة بديلة على أنها إجابة ذكاء اصطناعي.'
    };
  }
}
