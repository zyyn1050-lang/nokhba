import { supabase, isSupabaseConfigured } from './supabaseClient';

const BUCKET = 'curriculum-books';

// يجلب الكتب التي اكتمل رفعها والتحقق منها فقط (تضمنها سياسة RLS أيضاً).
export async function fetchBookEditions() {
  if (!isSupabaseConfigured) return { ok: false, reason: 'not_configured', books: [] };
  const { data: sess } = await supabase.auth.getSession();
  if (!sess.session) return { ok: false, reason: 'not_signed_in', books: [] };
  const { data, error } = await supabase
    .from('book_editions')
    .select('id,title,stage_id,grade,subject_id,part,edition_year,original_filename,file_size,storage_path')
    .eq('status', 'verified')
    .not('storage_path', 'is', null)
    .order('grade', { ascending: true })
    .order('title', { ascending: true });
  if (error) return { ok: false, reason: 'error', books: [] };
  return { ok: true, books: data || [] };
}

// رابط مؤقت قصير العمر لفتح الملف الخاص من التخزين.
export async function getBookUrl(storagePath) {
  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(storagePath, 600);
  if (error || !data?.signedUrl) return null;
  return data.signedUrl;
}
