const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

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
    return await res.json();
  } catch {
    return {
      configured: false,
      message: 'الخادم الخلفي غير متصل محلياً حالياً؛ يتم عرض الرد الإرشادي المبدئي.'
    };
  }
}
