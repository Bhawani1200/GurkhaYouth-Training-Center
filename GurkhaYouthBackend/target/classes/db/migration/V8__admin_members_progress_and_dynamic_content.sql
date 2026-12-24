-- V8: Admin Members, 1-Month Recruit Progress Tracker, Study Resources, Dynamic Site Content & Inquiry Read Tracking

ALTER TABLE inquiries
    ADD COLUMN IF NOT EXISTS is_read BOOLEAN NOT NULL DEFAULT FALSE;

ALTER TABLE notices
    ADD COLUMN IF NOT EXISTS track VARCHAR(40) NOT NULL DEFAULT 'GENERAL';

CREATE TABLE IF NOT EXISTS members (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    age INTEGER NOT NULL DEFAULT 19,
    phone VARCHAR(40) NOT NULL,
    email VARCHAR(160),
    district VARCHAR(100),
    target_force VARCHAR(40) NOT NULL DEFAULT 'BRITISH_ARMY',
    batch_name VARCHAR(100) NOT NULL DEFAULT 'Intake 2026 - Batch A',
    height_cm DOUBLE PRECISION,
    weight_kg DOUBLE PRECISION,
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    joined_at DATE NOT NULL DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS recruit_progress_logs (
    id BIGSERIAL PRIMARY KEY,
    member_id BIGINT NOT NULL REFERENCES members(id) ON DELETE CASCADE,
    log_month VARCHAR(7) NOT NULL,
    week_number INTEGER NOT NULL CHECK (week_number BETWEEN 1 AND 5),
    heaves_count INTEGER NOT NULL DEFAULT 0,
    running_seconds INTEGER NOT NULL DEFAULT 0,
    other_activity_name VARCHAR(120),
    other_activity_score INTEGER NOT NULL DEFAULT 0,
    remarks TEXT,
    logged_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_progress_member_month ON recruit_progress_logs(member_id, log_month);

CREATE TABLE IF NOT EXISTS study_resources (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    track VARCHAR(40) NOT NULL DEFAULT 'ALL',
    category VARCHAR(80) NOT NULL,
    file_url VARCHAR(600) NOT NULL,
    file_size_label VARCHAR(40) NOT NULL DEFAULT '1.2 MB PDF',
    storage_type VARCHAR(30) NOT NULL DEFAULT 'EXTERNAL_URL',
    download_count INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS site_content_blocks (
    id BIGSERIAL PRIMARY KEY,
    section_key VARCHAR(80) NOT NULL UNIQUE,
    title VARCHAR(180) NOT NULL,
    payload_json TEXT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Seed sample members
INSERT INTO members (full_name, age, phone, email, district, target_force, batch_name, height_cm, weight_kg, status, joined_at)
SELECT 'Prakash Gurung', 19, '9779846011223', 'prakash.gurung@example.com', 'Kaski', 'BRITISH_ARMY', 'Intake 2026 - Batch A', 171.0, 62.5, 'ACTIVE', CURRENT_DATE - INTERVAL '45 days'
WHERE NOT EXISTS (SELECT 1 FROM members WHERE full_name = 'Prakash Gurung');

INSERT INTO members (full_name, age, phone, email, district, target_force, batch_name, height_cm, weight_kg, status, joined_at)
SELECT 'Sudesh Rai', 20, '9779812345678', 'sudesh.rai@example.com', 'Sunsari', 'SINGAPORE_POLICE', 'Intake 2026 - Batch A', 173.0, 65.0, 'ACTIVE', CURRENT_DATE - INTERVAL '40 days'
WHERE NOT EXISTS (SELECT 1 FROM members WHERE full_name = 'Sudesh Rai');

INSERT INTO members (full_name, age, phone, email, district, target_force, batch_name, height_cm, weight_kg, status, joined_at)
SELECT 'Roshan Pun', 19, '9779856099887', 'roshan.pun@example.com', 'Myagdi', 'NEPAL_ARMY', 'Cadet Batch B', 169.5, 61.0, 'ACTIVE', CURRENT_DATE - INTERVAL '30 days'
WHERE NOT EXISTS (SELECT 1 FROM members WHERE full_name = 'Roshan Pun');

INSERT INTO members (full_name, age, phone, email, district, target_force, batch_name, height_cm, weight_kg, status, joined_at)
SELECT 'Nabin Limbu', 20, '9779803344556', 'nabin.limbu@example.com', 'Jhapa', 'SINGAPORE_POLICE', 'Intake 2026 - Batch A', 172.0, 64.0, 'ACTIVE', CURRENT_DATE - INTERVAL '25 days'
WHERE NOT EXISTS (SELECT 1 FROM members WHERE full_name = 'Nabin Limbu');

-- Seed current month weekly progress logs
INSERT INTO recruit_progress_logs (member_id, log_month, week_number, heaves_count, running_seconds, other_activity_name, other_activity_score, remarks)
SELECT m.id, TO_CHAR(CURRENT_DATE, 'YYYY-MM'), w.wk, 15 + w.wk, 142 - (w.wk * 3), '25kg Doko Climb', 78 + (w.wk * 4), 'Consistent weekly improvement'
FROM members m
CROSS JOIN (VALUES (1), (2), (3), (4)) AS w(wk)
WHERE m.full_name = 'Prakash Gurung'
  AND NOT EXISTS (SELECT 1 FROM recruit_progress_logs r WHERE r.member_id = m.id AND r.log_month = TO_CHAR(CURRENT_DATE, 'YYYY-MM'));

INSERT INTO recruit_progress_logs (member_id, log_month, week_number, heaves_count, running_seconds, other_activity_name, other_activity_score, remarks)
SELECT m.id, TO_CHAR(CURRENT_DATE, 'YYYY-MM'), w.wk, 14 + w.wk, 145 - (w.wk * 2), 'SPF Agility Circuit', 74 + (w.wk * 4), 'Strong pace on agility drills'
FROM members m
CROSS JOIN (VALUES (1), (2), (3)) AS w(wk)
WHERE m.full_name = 'Sudesh Rai'
  AND NOT EXISTS (SELECT 1 FROM recruit_progress_logs r WHERE r.member_id = m.id AND r.log_month = TO_CHAR(CURRENT_DATE, 'YYYY-MM'));

-- Seed 5 sample free study resources
INSERT INTO study_resources (title, description, track, category, file_url, file_size_label, storage_type, download_count, is_active)
SELECT 'British Army Regional & Central English Comprehension Pack', 'Passage practice, vocabulary drills, and grammar exercises modeled on Pokhara written exams.', 'BRITISH_ARMY', 'English', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '1.8 MB PDF', 'EXTERNAL_URL', 142, TRUE
WHERE NOT EXISTS (SELECT 1 FROM study_resources WHERE title = 'British Army Regional & Central English Comprehension Pack');

INSERT INTO study_resources (title, description, track, category, file_url, file_size_label, storage_type, download_count, is_active)
SELECT 'Gurkha Selection Arithmetic & Speed-Distance Formula Sheet', 'Solved ratios, percentages, averages, and time-distance problems with shortcuts.', 'BRITISH_ARMY', 'Mathematics', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '1.2 MB PDF', 'EXTERNAL_URL', 215, TRUE
WHERE NOT EXISTS (SELECT 1 FROM study_resources WHERE title = 'Gurkha Selection Arithmetic & Speed-Distance Formula Sheet');

INSERT INTO study_resources (title, description, track, category, file_url, file_size_label, storage_type, download_count, is_active)
SELECT 'Singapore Police Force Logical & Pattern Reasoning Workbook', 'Number series, spatial pattern sequences, and timed aptitude drills for SPF GC.', 'SINGAPORE_POLICE', 'IQ & Reasoning', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '2.1 MB PDF', 'EXTERNAL_URL', 164, TRUE
WHERE NOT EXISTS (SELECT 1 FROM study_resources WHERE title = 'Singapore Police Force Logical & Pattern Reasoning Workbook');

INSERT INTO study_resources (title, description, track, category, file_url, file_size_label, storage_type, download_count, is_active)
SELECT 'Selection Board Interview & Command Task Guide', 'Common board questions, self-introduction structure, and confidence tips from retired mentors.', 'ALL', 'Interview Prep', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '950 KB PDF', 'EXTERNAL_URL', 189, TRUE
WHERE NOT EXISTS (SELECT 1 FROM study_resources WHERE title = 'Selection Board Interview & Command Task Guide');

INSERT INTO study_resources (title, description, track, category, file_url, file_size_label, storage_type, download_count, is_active)
SELECT '2.4 km Run & 25 kg Doko Carry 8-Week Conditioning Plan', 'Progressive weekly running splits, hill endurance, heaves progression, and warm-ups.', 'NEPAL_ARMY', 'Physical Guide', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '1.5 MB PDF', 'EXTERNAL_URL', 230, TRUE
WHERE NOT EXISTS (SELECT 1 FROM study_resources WHERE title = '2.4 km Run & 25 kg Doko Carry 8-Week Conditioning Plan');

-- Seed default dynamic site content blocks
INSERT INTO site_content_blocks (section_key, title, payload_json, is_active)
SELECT 'force_guides', 'Force Guides', '{"britishArmyAge":"18-21 years","spfAge":"18-21 years","nepalArmyAge":"18-22 (Sainya) / 18-21 (+2 Cadet)"}', TRUE
WHERE NOT EXISTS (SELECT 1 FROM site_content_blocks WHERE section_key = 'force_guides');

INSERT INTO site_content_blocks (section_key, title, payload_json, is_active)
SELECT 'banners_ticker', 'Banners & Urgent Ticker', '{"tickerText":"Intake 2026 Admissions Open — Pokhara & Kathmandu Batches","expiresOn":"2026-12-31","ctaText":"Inquire Now"}', TRUE
WHERE NOT EXISTS (SELECT 1 FROM site_content_blocks WHERE section_key = 'banners_ticker');

INSERT INTO site_content_blocks (section_key, title, payload_json, is_active)
SELECT 'mission_vision_stats', 'Mission, Vision, Pillars & Stat Counters', '{"yearsExperience":5,"traineesTrained":500,"instructorsCount":3,"successStoriesCount":7}', TRUE
WHERE NOT EXISTS (SELECT 1 FROM site_content_blocks WHERE section_key = 'mission_vision_stats');

INSERT INTO site_content_blocks (section_key, title, payload_json, is_active)
SELECT 'daily_timetable', 'Daily Residential Timetable', '{"wakeUp":"05:00 AM","morningRun":"05:30 AM","academicClasses":"10:00 AM","eveningDrills":"04:00 PM"}', TRUE
WHERE NOT EXISTS (SELECT 1 FROM site_content_blocks WHERE section_key = 'daily_timetable');
