import { supabase, isSupabaseConfigured } from './supabaseClient';

function normalize(row) {
  return {
    id: row.id,
    score: row.score,
    total: row.total_questions,
    weakTopics: Array.isArray(row.weak_topics) ? row.weak_topics : [],
    date: row.created_at ? new Date(row.created_at).toLocaleDateString('ar-YE') : '',
    createdAt: row.created_at
  };
}

export async function fetchQuizResults(userId) {
  if (!isSupabaseConfigured || !userId) return { ok: false, results: [] };
  try {
    const { data, error } = await supabase
      .from('quiz_results')
      .select('id,score,total_questions,weak_topics,created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(50);
    if (error) return { ok: false, results: [] };
    return { ok: true, results: (data || []).map(normalize) };
  } catch {
    return { ok: false, results: [] };
  }
}

export async function persistQuizResult(userId, result) {
  if (!isSupabaseConfigured || !userId) return { ok: false };
  try {
    const { data, error } = await supabase
      .from('quiz_results')
      .insert({
        user_id: userId,
        score: Number(result.score),
        total_questions: Number(result.total),
        weak_topics: Array.isArray(result.weakTopics) ? result.weakTopics : []
      })
      .select('id,score,total_questions,weak_topics,created_at')
      .single();
    if (error || !data) return { ok: false };
    return { ok: true, result: normalize(data) };
  } catch {
    return { ok: false };
  }
}
