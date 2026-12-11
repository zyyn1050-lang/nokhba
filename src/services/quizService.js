import { supabase, isSupabaseConfigured } from './supabaseClient';

export async function saveQuizResult({ score, total, weakTopics }) {
  if (!isSupabaseConfigured) {
    return { ok: false, message: 'حفظ النتائج غير متاح لأن قاعدة البيانات غير مهيأة.' };
  }

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { ok: false, message: 'سجّل الدخول حتى تُحفظ نتيجتك في حسابك.' };
  }

  const safeScore = Number(score);
  const safeTotal = Number(total);
  if (!Number.isInteger(safeScore) || !Number.isInteger(safeTotal) ||
      safeTotal < 1 || safeTotal > 200 || safeScore < 0 || safeScore > safeTotal) {
    return { ok: false, message: 'تعذّر حفظ نتيجة غير صالحة.' };
  }

  const topics = Array.isArray(weakTopics)
    ? weakTopics.filter((topic) => typeof topic === 'string').slice(0, 100)
    : [];

  const { error } = await supabase.from('quiz_results').insert({
    user_id: user.id,
    score: safeScore,
    total_questions: safeTotal,
    weak_topics: topics
  });

  if (error) {
    return { ok: false, message: 'تعذّر حفظ النتيجة حالياً. نتيجتك ظاهرة، لكن لم تُحفظ في الحساب.' };
  }

  return { ok: true, message: 'تم حفظ نتيجتك في حسابك بنجاح.' };
}

export async function loadQuizResults() {
  if (!isSupabaseConfigured) return { ok: false, data: [], message: 'قاعدة البيانات غير مهيأة.' };

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return { ok: false, data: [], message: 'لا يوجد حساب مسجل الدخول.' };

  const { data, error } = await supabase
    .from('quiz_results')
    .select('id, score, total_questions, weak_topics, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) return { ok: false, data: [], message: 'تعذّر تحميل سجل الاختبارات.' };

  return {
    ok: true,
    data: (data || []).map((row) => ({
      id: row.id,
      score: row.score,
      total: row.total_questions,
      weakTopics: Array.isArray(row.weak_topics) ? row.weak_topics : [],
      date: row.created_at
    }))
  };
}
