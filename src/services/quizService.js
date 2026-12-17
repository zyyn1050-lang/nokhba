import { supabase, isSupabaseConfigured } from './supabaseClient';
import { sanitizeQuizResult } from './quizResultValidation.js';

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
  if (!userId) return { ok: false };
  const cleanResult = sanitizeQuizResult(result);
  if (!cleanResult) return { ok: false };

  try {
    const currentUser = await getCurrentUser(userId);
    if (!currentUser) return { ok: false };
    const { data, error } = await supabase
      .from('quiz_results')
      .insert({
        user_id: currentUser.id,
        score: cleanResult.score,
        total_questions: cleanResult.total,
        weak_topics: cleanResult.weakTopics
      })
      .select('id,score,total_questions,weak_topics,created_at')
      .single();
    if (error || !data) return { ok: false };
    return { ok: true, result: normalize(data) };
  } catch {
    return { ok: false };
  }
}
