import { supabase, isSupabaseConfigured } from './supabaseClient';

const NOT_CONFIGURED = 'خدمة الحسابات غير مهيأة: ملف .env لا يحتوي على VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY.';

function arabicError(error) {
  const msg = (error?.message || '').toLowerCase();
  if (msg.includes('invalid login credentials')) return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
  if (msg.includes('email not confirmed')) return 'لم يتم تأكيد بريدك بعد. افتح الرسالة التي وصلتك واضغط رابط التأكيد.';
  if (msg.includes('already registered')) return 'هذا البريد مسجّل مسبقاً. جرّب تسجيل الدخول.';
  if (msg.includes('rate limit') || msg.includes('too many')) return 'محاولات كثيرة. انتظر قليلاً ثم أعد المحاولة.';
  if (msg.includes('password') && msg.includes('characters')) return 'كلمة المرور قصيرة. استخدم 8 أحرف على الأقل.';
  if (msg.includes('weak') || msg.includes('pwned')) return 'كلمة المرور ضعيفة أو شائعة. اختر كلمة أقوى.';
  if (msg.includes('failed to fetch') || msg.includes('network')) return 'تعذّر الاتصال بالخادم. تحقق من الإنترنت.';
  return 'تعذّر إتمام العملية. حاول مرة أخرى.';
}

export async function registerAccount(form) {
  if (!isSupabaseConfigured) return { ok: false, message: NOT_CONFIGURED };
  const { data, error } = await supabase.auth.signUp({
    email: form.email.trim(),
    password: form.password,
    options: {
      emailRedirectTo: window.location.origin,
      data: {
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim(),
        birth_year: String(form.birthYear),
        country: form.country.trim(),
        grade: form.grade,
        school_name: form.schoolName.trim(),
        difficult_subject: form.difficultSubject,
        favorite_subjects: form.favoriteSubject,
        learning_style: form.learningStyle,
        current_level: form.currentLevel,
        target_grade: form.targetGrade
      }
    }
  });
  if (error) return { ok: false, message: arabicError(error) };
  // Supabase تُرجع مستخدماً بلا هويات إذا كان البريد مسجلاً مسبقاً
  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    return { ok: false, message: 'هذا البريد مسجّل مسبقاً. جرّب تسجيل الدخول.' };
  }
  if (!data.session) {
    return { ok: true, needsConfirmation: true, message: 'تم إنشاء الحساب. أرسلنا رسالة تأكيد إلى بريدك؛ اضغط الرابط فيها ثم سجّل الدخول.' };
  }
  return { ok: true, message: 'تم إنشاء حسابك وتسجيل دخولك بنجاح.' };
}

export async function loginAccount(email, password) {
  if (!isSupabaseConfigured) return { ok: false, message: NOT_CONFIGURED };
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error) return { ok: false, message: arabicError(error) };
  return { ok: true, message: 'تم تسجيل الدخول بنجاح.' };
}

export async function requestPasswordReset(email) {
  if (!isSupabaseConfigured) return { ok: false, message: NOT_CONFIGURED };
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin });
  if (error) return { ok: false, message: arabicError(error) };
  // رسالة واحدة سواء كان البريد موجوداً أم لا، حتى لا نكشف من هو مسجّل
  return { ok: true, message: 'إن كان البريد مسجلاً لدينا فسيصله رابط لاستعادة كلمة المرور.' };
}

export async function setNewPassword(password) {
  if (!isSupabaseConfigured) return { ok: false, message: NOT_CONFIGURED };
  const { error } = await supabase.auth.updateUser({ password });
  if (error) return { ok: false, message: arabicError(error) };
  return { ok: true, message: 'تم تغيير كلمة المرور بنجاح.' };
}

export async function signOutAccount() {
  if (!isSupabaseConfigured) return;
  await supabase.auth.signOut();
}

// يحوّل صف profiles وتفضيلات التعلم إلى الشكل الذي تتوقعه مكونات الواجهة الحالية
export async function loadUserFromSession(session) {
  if (!isSupabaseConfigured || !session?.user) return null;
  const uid = session.user.id;
  const [{ data: p }, { data: pref }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', uid).maybeSingle(),
    supabase.from('learning_preferences').select('*').eq('user_id', uid).maybeSingle()
  ]);
  if (!p) return null;
  const age = p.birth_year ? new Date().getFullYear() - p.birth_year : undefined;
  return {
    id: uid,
    firstName: p.first_name,
    lastName: p.last_name,
    displayName: p.display_name || [p.first_name, p.last_name].filter(Boolean).join(' ') || 'طالب نُخبة',
    email: session.user.email,
    age,
    country: p.country,
    grade: p.grade || 'غير محدد',
    schoolName: p.school_name || 'غير محددة',
    role: p.role,
    points: p.points,
    level: p.level_name,
    verifiedEmail: Boolean(session.user.email_confirmed_at),
    isSuspended: p.is_suspended,
    preferences: {
      difficultSubject: pref?.difficult_subject,
      favoriteSubject: pref?.favorite_subjects,
      learningStyle: pref?.learning_style,
      currentLevel: pref?.current_level,
      targetGrade: pref?.target_grade
    }
  };
}


// تحديث اسم المدرسة للحساب الحالي فقط، وفق صلاحيات RLS وقيود أعمدة الملف الشخصي.
export async function updateSchoolNameForCurrentUser(schoolName) {
  if (!isSupabaseConfigured) return { ok: false, message: 'خدمة الحسابات غير مهيأة حالياً.' };
  const value = String(schoolName || '').trim();
  if (!value || value.length > 180) return { ok: false, message: 'يرجى إدخال اسم مدرسة صحيح (حتى 180 حرفاً).' };
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) return { ok: false, message: 'سجّل الدخول أولاً لتعديل بياناتك.' };
  const { error } = await supabase.from('profiles').update({ school_name: value }).eq('id', user.id);
  if (error) return { ok: false, message: 'تعذّر حفظ اسم المدرسة. حاول لاحقاً.' };
  return { ok: true, message: 'تم حفظ اسم المدرسة في حسابك.' };
}
