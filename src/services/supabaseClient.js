import { createClient } from '@supabase/supabase-js';

// المفتاح العام (anon/publishable) مصمَّم ليظهر في المتصفح؛ الحماية الفعلية تأتي من سياسات RLS في قاعدة البيانات.
// لا تضع هنا أبداً مفتاح service_role أو أي مفتاح سري.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && key);

export const supabase = isSupabaseConfigured
  ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } })
  : null;
