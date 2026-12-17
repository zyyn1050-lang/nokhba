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

async function getCurrentUser(expectedUserId) {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await supabase.auth.getUser();
  const currentUser = data?.user;
  if (error || !currentUser?.id || (expectedUserId && currentUser.id !== expectedUserId)) return null;
  return currentUser;
}

export async function fetchQuizResults(userId) {
  if (!userId) return { ok: false, results: [] };
  try {
    const currentUser = await getCurrentUser(userId);
    if (!currentUser) return { ok: false, results: [] };
    const { data, error } = await supabase
      .from('quiz_results')
      .select('id,score,total_questions,weak_topics,created_at')
      .eq('user_id', currentUser.id)
      .order('created_at', { ascending: false })
      .limit(50);
    if (error) return { ok: false, results: [] };
    return { ok: true, results: (data || []).map(normalize) };
  } catch {
    return { ok: false, results: [] };
  }
}

export async function persistQuizResult(userId, result) {
  if (!userId || !result) return { ok: false };
  const score = Number(result.score);
  const total = Number(result.total);
  const weakTopics = Array.isArray(result.weakTopics)
    ? result.weakTopics.filter((topic) => typeof topic === 'string').slice(0, 100)
    : [];

  // These are personal study records, not verified competition scores or reward points.
  if (!Number.isInteger(score) || !Number.isInteger(total) || total < 1 || total > 200 || score < 0 || score > total) {
    return { ok: false };
  }

  try {
    const currentUser = await getCurrentUser(userId);
    if (!currentUser) return { ok: false };
    const { data, error } = await supabase
      .from('quiz_results')
      .insert({
        user_id: currentUser.id,
        score,
        total_questions: total,
        weak_topics: weakTopics
      })
      .select('id,score,total_questions,weak_topics,created_at')
      .single();
    if (error || !data) return { ok: false };
    return { ok: true, result: normalize(data) };
  } catch {
    return { ok: false };
  }
}
