-- V10: Training Center Management (Member Extended Schema & Dynamic Weekly Papers)

ALTER TABLE members
    ADD COLUMN IF NOT EXISTS address VARCHAR(255),
    ADD COLUMN IF NOT EXISTS gender VARCHAR(20) NOT NULL DEFAULT 'MALE',
    ADD COLUMN IF NOT EXISTS blood_type VARCHAR(10),
    ADD COLUMN IF NOT EXISTS emergency_contact VARCHAR(40);

UPDATE members
SET address = COALESCE(address, district, 'Pokhara, Kaski'),
    blood_type = COALESCE(blood_type, CASE WHEN id % 4 = 1 THEN 'O+' WHEN id % 4 = 2 THEN 'A+' WHEN id % 4 = 3 THEN 'B+' ELSE 'AB+' END),
    emergency_contact = COALESCE(emergency_contact, phone)
WHERE address IS NULL OR blood_type IS NULL OR emergency_contact IS NULL;

CREATE TABLE IF NOT EXISTS weekly_papers (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    week_label VARCHAR(80) NOT NULL,
    target_force VARCHAR(40) NOT NULL DEFAULT 'ALL',
    duration_minutes INT NOT NULL DEFAULT 30,
    paper_pdf_url VARCHAR(600) NOT NULL,
    answer_pdf_url VARCHAR(600),
    answer_release_at TIMESTAMPTZ NOT NULL,
    is_published BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO weekly_papers (title, week_label, target_force, duration_minutes, paper_pdf_url, answer_pdf_url, answer_release_at, is_published)
SELECT 'Week 14 — British Army English & Arithmetic Mock Paper', 'Week 14', 'BRITISH_ARMY', 45,
       'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
       'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
       NOW() - INTERVAL '2 days', TRUE
WHERE NOT EXISTS (SELECT 1 FROM weekly_papers WHERE week_label = 'Week 14' AND target_force = 'BRITISH_ARMY');

INSERT INTO weekly_papers (title, week_label, target_force, duration_minutes, paper_pdf_url, answer_pdf_url, answer_release_at, is_published)
SELECT 'Week 14 — Singapore Police Logical Reasoning & Aptitude Set', 'Week 14', 'SINGAPORE_POLICE', 40,
       'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
       'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
       NOW() - INTERVAL '1 day', TRUE
WHERE NOT EXISTS (SELECT 1 FROM weekly_papers WHERE week_label = 'Week 14' AND target_force = 'SINGAPORE_POLICE');

INSERT INTO weekly_papers (title, week_label, target_force, duration_minutes, paper_pdf_url, answer_pdf_url, answer_release_at, is_published)
SELECT 'Week 15 — Nepal Army Loksewa GK & IQ Practice Paper', 'Week 15', 'NEPAL_ARMY', 45,
       'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
       'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
       NOW() + INTERVAL '3 days', TRUE
WHERE NOT EXISTS (SELECT 1 FROM weekly_papers WHERE week_label = 'Week 15' AND target_force = 'NEPAL_ARMY');
