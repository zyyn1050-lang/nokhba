-- قاعدة بيانات منصة NOKHBA | نُخبة (PostgreSQL Schema)
-- ملاحظة: هذا المخطط يمثل البنية المقترحة للبيئة الحقيقية ولا يحتوي على أي بيانات سرية.

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  display_name VARCHAR(120),
  email VARCHAR(180) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  birth_year INT,
  country VARCHAR(100) DEFAULT 'اليمن',
  grade VARCHAR(120) NOT NULL,
  school_name VARCHAR(180) NOT NULL,
  role VARCHAR(30) DEFAULT 'student', -- student | teacher | owner
  points INT DEFAULT 0,
  level_name VARCHAR(60) DEFAULT 'مبتدئ',
  is_verified BOOLEAN DEFAULT FALSE,
  is_suspended BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE learning_preferences (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  difficult_subject VARCHAR(120),
  favorite_subjects TEXT,
  learning_style VARCHAR(60),
  current_level VARCHAR(60),
  target_grade VARCHAR(60),
  generated_plan JSONB
);

CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(220) NOT NULL,
  stage_id VARCHAR(50) NOT NULL,
  grade VARCHAR(120) NOT NULL,
  subject_id VARCHAR(60) NOT NULL,
  chapters JSONB,
  pages JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE quiz_results (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  score INT NOT NULL,
  total_questions INT NOT NULL,
  weak_topics JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE competitions (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  subject VARCHAR(100) NOT NULL,
  grade VARCHAR(120) NOT NULL,
  mode VARCHAR(50) DEFAULT 'solo',
  duration_seconds INT DEFAULT 60,
  status VARCHAR(30) DEFAULT 'open',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE community_posts (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  likes_count INT DEFAULT 0,
  is_flagged BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE direct_messages (
  id SERIAL PRIMARY KEY,
  sender_id INT REFERENCES users(id) ON DELETE CASCADE,
  receiver_id INT REFERENCES users(id) ON DELETE CASCADE,
  message_text TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE audit_logs (
  id SERIAL PRIMARY KEY,
  actor_id INT,
  action VARCHAR(200) NOT NULL,
  details TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
