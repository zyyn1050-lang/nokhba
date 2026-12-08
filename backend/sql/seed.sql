-- بيانات تجريبية أولية لبيئة التطوير والاختبار (لا تحتوي على كلمات مرور حقيقية)
INSERT INTO users (first_name, last_name, display_name, email, password_hash, birth_year, country, grade, school_name, role, points, level_name, is_verified)
VALUES
('سارة', 'الحميري', 'سارة • نُخبة', 'sara.student@example.org', 'DEV_ONLY_NOT_A_REAL_HASH', 2011, 'اليمن', 'الصف التاسع الأساسي', 'مدارس النخبة النموذجية - صنعاء', 'student', 240, 'مجتهد', TRUE),
('أحمد', 'الزبيري', 'أ. أحمد الزبيري', 'ahmed.teacher@example.org', 'DEV_ONLY_NOT_A_REAL_HASH', 1990, 'اليمن', 'الصف التاسع الأساسي', 'ثانوية جمال عبد الناصر - صنعاء', 'teacher', 500, 'متفوق', TRUE),
('مؤسسة', 'نُخبة', 'مالكة المنصة', 'owner@example.org', 'DEV_ONLY_NOT_A_REAL_HASH', 1998, 'اليمن', 'إدارة المنصة', 'NOKHBA Platform', 'owner', 1200, 'أسطورة العلم', TRUE);

INSERT INTO books (title, stage_id, grade, subject_id, chapters, pages)
VALUES
('الرياضيات - الجزء الأول', 'preparatory', 'الصف التاسع الأساسي', 'math', '["المقادير الجبرية", "الهندسة"]', '["صفحة 1: مقدمة في المعادلات", "صفحة 2: الهندسة المستوية"]');
