-- ============================================================================
-- GurkhaYouth Wilcon Layout Schema & Seed Updates (V4)
-- ============================================================================

-- 1. Site Settings: Wilcon Utility Bar, About Video, Stats, CTA Banner, Disclaimer
ALTER TABLE site_settings
    ADD COLUMN IF NOT EXISTS hotline_phone          VARCHAR(60)  DEFAULT '+977-9856012345',
    ADD COLUMN IF NOT EXISTS support_hours_label    VARCHAR(100) DEFAULT 'Call Us Now — 7 Days Support',
    ADD COLUMN IF NOT EXISTS about_heading          VARCHAR(220) DEFAULT 'Disciplined Training for British Army & Singapore Police',
    ADD COLUMN IF NOT EXISTS about_description      TEXT         DEFAULT 'GurkhaYouth Training Center in Pokhara prepares Nepali youth aged 18–21 with structured physical conditioning, 25kg doko carry drills, English & Mathematics mastery, and authentic mock selection board interviews led by ex-servicemen.',
    ADD COLUMN IF NOT EXISTS about_video_url        VARCHAR(500) DEFAULT 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    ADD COLUMN IF NOT EXISTS about_image_url        VARCHAR(500) DEFAULT 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80',
    ADD COLUMN IF NOT EXISTS cta_banner_title       VARCHAR(220) DEFAULT 'Preparing Young Men Aged 18–21 for Final Selection',
    ADD COLUMN IF NOT EXISTS cta_banner_subtitle    VARCHAR(300) DEFAULT 'Book a free physical baseline check, BMI assessment, and academic consultation in Pokhara.',
    ADD COLUMN IF NOT EXISTS recruitment_disclaimer TEXT         DEFAULT 'GurkhaYouth is an independent private training center. Official British Army (Brigade of Gurkhas) and Singapore Police Force recruitment is strictly free, fair, and transparent.';

UPDATE site_settings SET
    hotline_phone = COALESCE(hotline_phone, phone),
    support_hours_label = COALESCE(support_hours_label, 'Call Us Now — 7 Days Support'),
    hero_headline = 'WE BUILD FUTURE GURKHAS',
    hero_subheadline = 'Structured physical conditioning, academic mastery, and weekly mock exams for Nepali youth aged 18–21 preparing for British Army & Singapore Police Force selection.';

-- 2. Highlight Pillars (3-Column Strip Below Hero)
CREATE TABLE IF NOT EXISTS highlight_pillars (
    id              BIGSERIAL PRIMARY KEY,
    title           VARCHAR(150) NOT NULL,
    description     TEXT         NOT NULL,
    icon_name       VARCHAR(60)  NOT NULL DEFAULT 'shield',
    theme_variant   VARCHAR(20)  NOT NULL DEFAULT 'DARK', -- DARK | ACCENT
    display_order   INTEGER      NOT NULL DEFAULT 0,
    is_active       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

INSERT INTO highlight_pillars (title, description, icon_name, theme_variant, display_order, is_active) VALUES
(
    'Ex-Servicemen Instructors',
    'Authentic British Army & Singapore Police Force physical, academic, and selection board interview coaching.',
    'shield', 'DARK', 1, TRUE
),
(
    'Daily Physical Drills',
    'Structured 5:00 AM track runs, 25kg hill doko carry, heaves, jerry can carry, and pre-medical conditioning.',
    'dumbbell', 'ACCENT', 2, TRUE
),
(
    'Weekly Practice Tests',
    'Free weekly online MCQs, timed mock papers, and model answers with server-scheduled answer releases.',
    'clipboard', 'DARK', 3, TRUE
);

-- 3. Programs updates (icon_name, display_order)
ALTER TABLE programs
    ADD COLUMN IF NOT EXISTS icon_name      VARCHAR(60) DEFAULT 'shield',
    ADD COLUMN IF NOT EXISTS display_order  INTEGER     NOT NULL DEFAULT 0;

UPDATE programs SET icon_name = 'shield', display_order = 1 WHERE slug = 'british-army-full-selection-prep';
UPDATE programs SET icon_name = 'badge',  display_order = 2 WHERE slug = 'singapore-police-force-gc-mastery';
UPDATE programs SET icon_name = 'dumbbell', display_order = 3 WHERE slug = 'intensive-physical-doko-carry';

-- 4. Media Assets / Gallery updates (6-card 3x2 grid on Home)
ALTER TABLE media_assets
    ADD COLUMN IF NOT EXISTS location_or_batch VARCHAR(120) DEFAULT 'Pokhara Campus';

UPDATE media_assets SET show_on_home = TRUE, category_label = 'PHYSICAL DRILL', location_or_batch = 'Pokhara Track • Batch 2026', display_order = 1 WHERE id = 1;
UPDATE media_assets SET show_on_home = TRUE, category_label = 'STRENGTH & HEAVES', location_or_batch = 'Morning Conditioning', display_order = 2 WHERE id = 2;
UPDATE media_assets SET show_on_home = TRUE, category_label = 'ACADEMIC CLASS', location_or_batch = 'Written Mock Hall', display_order = 3 WHERE id = 3;
UPDATE media_assets SET show_on_home = TRUE, category_label = 'DOKO CARRY', location_or_batch = 'Hill Endurance Trial', display_order = 4 WHERE id = 4;
UPDATE media_assets SET show_on_home = TRUE, category_label = 'INTERVIEW PREP', location_or_batch = 'Mock Selection Board', display_order = 5 WHERE id = 5;

INSERT INTO media_assets (title, category, category_label, caption_title, location_or_batch, show_on_home, display_order, storage_type, file_url, mime_type, file_size_bytes, description)
SELECT '2.4km Timed Track Evaluation', 'Gallery', 'ENDURANCE TEST', '2.4km Timed Track Evaluation', 'Saturday Assessment', TRUE, 6, 'GOOGLE_DRIVE',
       'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1000&q=80', 'image/jpeg', 280000,
       'Bi-weekly timed 2.4km evaluation run for British Army & SPF batches.'
WHERE NOT EXISTS (SELECT 1 FROM media_assets WHERE title = '2.4km Timed Track Evaluation');

-- 5. Testimonials updates (circular avatar + role_or_selection_tag)
ALTER TABLE testimonials
    ADD COLUMN IF NOT EXISTS role_or_selection_tag VARCHAR(140),
    ADD COLUMN IF NOT EXISTS avatar_url            VARCHAR(500);

UPDATE testimonials SET
    role_or_selection_tag = 'Selected — British Army 2025',
    avatar_url = 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80'
WHERE id = 1;

UPDATE testimonials SET
    role_or_selection_tag = 'Selected — Singapore Police Force 2025',
    avatar_url = 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=250&q=80'
WHERE id = 2;

UPDATE testimonials SET
    role_or_selection_tag = 'Selected — British Army 2024',
    avatar_url = 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80'
WHERE id = 3;

-- 6. Notices updates (author_name)
ALTER TABLE notices
    ADD COLUMN IF NOT EXISTS author_name VARCHAR(100) NOT NULL DEFAULT 'Admin';

-- 7. Inquiries updates (selected_program)
ALTER TABLE inquiries
    ADD COLUMN IF NOT EXISTS selected_program VARCHAR(120);

UPDATE inquiries SET selected_program = COALESCE(selected_program, preferred_track);
