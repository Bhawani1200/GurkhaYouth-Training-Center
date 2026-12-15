-- ============================================================================
-- GurkhaYouth Training Center - Initial PostgreSQL Schema (V1)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Admins
CREATE TABLE admins (
    id              BIGSERIAL PRIMARY KEY,
    full_name       VARCHAR(120) NOT NULL,
    email           VARCHAR(160) NOT NULL UNIQUE,
    password_hash   VARCHAR(255) NOT NULL,
    role            VARCHAR(40)  NOT NULL DEFAULT 'SUPER_ADMIN',
    last_login_at   TIMESTAMPTZ,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 2. Refresh Tokens (with rotation & revocation)
CREATE TABLE refresh_tokens (
    id              BIGSERIAL PRIMARY KEY,
    admin_id        BIGINT       NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
    token_hash      VARCHAR(128) NOT NULL UNIQUE,
    expires_at      TIMESTAMPTZ  NOT NULL,
    revoked         BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_refresh_tokens_admin ON refresh_tokens(admin_id);
CREATE INDEX idx_refresh_tokens_hash  ON refresh_tokens(token_hash);

-- 3. Site Settings (Singleton config row id = 1)
CREATE TABLE site_settings (
    id                      BIGSERIAL PRIMARY KEY,
    center_name             VARCHAR(150) NOT NULL DEFAULT 'GurkhaYouth Training Center',
    tagline                 VARCHAR(255) NOT NULL DEFAULT 'Disciplined Pre-Recruitment Training for British Army & Singapore Police Force',
    logo_url                VARCHAR(500),
    phone                   VARCHAR(60)  NOT NULL DEFAULT '+977-9800000000',
    secondary_phone         VARCHAR(60),
    email                   VARCHAR(160) NOT NULL DEFAULT 'info@gurkhayouth.com.np',
    address                 VARCHAR(300) NOT NULL DEFAULT 'Pokhara-10, Amarsingh Chowk, Kaski, Nepal',
    whatsapp_number         VARCHAR(40)  DEFAULT '9779800000000',
    whatsapp_community_url  VARCHAR(500) DEFAULT 'https://chat.whatsapp.com/gurkhayouth-community',
    facebook_url            VARCHAR(500),
    instagram_url           VARCHAR(500),
    youtube_url             VARCHAR(500),
    tiktok_url              VARCHAR(500),
    banner_enabled          BOOLEAN      NOT NULL DEFAULT TRUE,
    banner_text             VARCHAR(300) DEFAULT 'Intake 2026/27 Admissions Open — British Army & SPF Combined Batch Starting Soon!',
    banner_link_text        VARCHAR(80)  DEFAULT 'Read more',
    banner_link_url         VARCHAR(300) DEFAULT '/programs',
    hero_kicker             VARCHAR(120) DEFAULT '#1 Pre-Recruitment Training Center in Nepal',
    hero_headline           VARCHAR(220) DEFAULT 'Prepare with Discipline for British Army & Singapore Police Selection',
    hero_subheadline        TEXT         DEFAULT 'Structured physical drills, English & Mathematics mastery, interview coaching, and pre-medical readiness for Nepali youth aged 18–21.',
    stat_trainees_count     INTEGER      NOT NULL DEFAULT 1450,
    stat_trainees_label     VARCHAR(80)  NOT NULL DEFAULT 'Trainees Trained',
    stat_selections_count   INTEGER      NOT NULL DEFAULT 320,
    stat_selections_label   VARCHAR(80)  NOT NULL DEFAULT 'Final Selections',
    pwa_banner_title        VARCHAR(120) DEFAULT 'Install GurkhaYouth App',
    pwa_banner_subtitle     VARCHAR(255) DEFAULT 'Add to your home screen for instant access to Weekly Practice Questions & recruitment notices.',
    map_embed_url           TEXT,
    created_at              TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 4. Hero Slides
CREATE TABLE hero_slides (
    id              BIGSERIAL PRIMARY KEY,
    title           VARCHAR(180) NOT NULL,
    subtitle        VARCHAR(300),
    caption         VARCHAR(300),
    image_url       VARCHAR(500) NOT NULL,
    cta_text        VARCHAR(80),
    cta_link        VARCHAR(300),
    display_order   INTEGER      NOT NULL DEFAULT 0,
    is_active       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 5. Marquee Items
CREATE TABLE marquee_items (
    id                  BIGSERIAL PRIMARY KEY,
    label               VARCHAR(160) NOT NULL,
    icon_or_logo_url    VARCHAR(500),
    display_order       INTEGER      NOT NULL DEFAULT 0,
    is_active           BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 6. Programs
CREATE TABLE programs (
    id                  BIGSERIAL PRIMARY KEY,
    title               VARCHAR(180) NOT NULL,
    slug                VARCHAR(200) NOT NULL UNIQUE,
    track               VARCHAR(60)  NOT NULL, -- BRITISH_ARMY, SINGAPORE_POLICE, COMBINED
    category            VARCHAR(80)  NOT NULL, -- British Army, Singapore Police Force, Physical Training, Academic & Math, Interview & English, Pre-Medical
    batch_status        VARCHAR(40)  NOT NULL DEFAULT 'ONGOING', -- ONGOING, UPCOMING, COMPLETED
    short_description   TEXT         NOT NULL,
    full_description    TEXT         NOT NULL,
    duration            VARCHAR(80)  NOT NULL,
    fee_label           VARCHAR(100) NOT NULL,
    thumbnail_url       VARCHAR(500),
    is_featured         BOOLEAN      NOT NULL DEFAULT FALSE,
    is_archived         BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_programs_slug     ON programs(slug);
CREATE INDEX idx_programs_status   ON programs(batch_status, is_archived);
CREATE INDEX idx_programs_category ON programs(category);

-- 7. Packages
CREATE TABLE packages (
    id              BIGSERIAL PRIMARY KEY,
    name            VARCHAR(150) NOT NULL,
    badge           VARCHAR(60),
    price_label     VARCHAR(100) NOT NULL,
    duration_label  VARCHAR(80)  NOT NULL,
    description     TEXT,
    features_json   TEXT         NOT NULL DEFAULT '[]', -- JSON array of strings
    is_popular      BOOLEAN      NOT NULL DEFAULT FALSE,
    display_order   INTEGER      NOT NULL DEFAULT 0,
    is_active       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 8. Why Choose Us
CREATE TABLE why_choose_us (
    id              BIGSERIAL PRIMARY KEY,
    title           VARCHAR(150) NOT NULL,
    description     TEXT         NOT NULL,
    icon_name       VARCHAR(60)  NOT NULL DEFAULT 'shield',
    display_order   INTEGER      NOT NULL DEFAULT 0,
    is_active       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 9. Instructors
CREATE TABLE instructors (
    id                  BIGSERIAL PRIMARY KEY,
    full_name           VARCHAR(150) NOT NULL,
    rank_or_role        VARCHAR(150) NOT NULL,
    bio                 TEXT,
    photo_url           VARCHAR(500),
    experience_years    INTEGER      NOT NULL DEFAULT 5,
    display_order       INTEGER      NOT NULL DEFAULT 0,
    is_active           BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 10. Success Stories
CREATE TABLE success_stories (
    id              BIGSERIAL PRIMARY KEY,
    person_name     VARCHAR(150) NOT NULL,
    role_tag        VARCHAR(120) NOT NULL, -- e.g. Selected — British Army 2025
    selection_year  INTEGER,
    track           VARCHAR(60)  NOT NULL DEFAULT 'BRITISH_ARMY',
    rating          INTEGER      NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    testimonial     TEXT         NOT NULL,
    photo_url       VARCHAR(500),
    is_featured     BOOLEAN      NOT NULL DEFAULT TRUE,
    is_active       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 11. Notices & Training Guides
CREATE TABLE notices (
    id              BIGSERIAL PRIMARY KEY,
    title           VARCHAR(220) NOT NULL,
    slug            VARCHAR(240) NOT NULL UNIQUE,
    category        VARCHAR(80)  NOT NULL DEFAULT 'Recruitment Notice',
    excerpt         TEXT         NOT NULL,
    content_html    TEXT         NOT NULL,
    thumbnail_url   VARCHAR(500),
    attachment_url  VARCHAR(500),
    published_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    status          VARCHAR(30)  NOT NULL DEFAULT 'PUBLISHED', -- DRAFT, PUBLISHED, ARCHIVED
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_notices_slug   ON notices(slug);
CREATE INDEX idx_notices_status ON notices(status, published_at DESC);

-- 12. FAQs
CREATE TABLE faqs (
    id              BIGSERIAL PRIMARY KEY,
    category        VARCHAR(80)  NOT NULL, -- General, Eligibility & Age, Physical & Medical, Fees & Hostel, Weekly Practice
    question        VARCHAR(300) NOT NULL,
    answer          TEXT         NOT NULL,
    display_order   INTEGER      NOT NULL DEFAULT 0,
    is_active       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- 13. Weekly Practice Sets
CREATE TABLE practice_sets (
    id                  BIGSERIAL PRIMARY KEY,
    title               VARCHAR(220) NOT NULL,
    slug                VARCHAR(240) NOT NULL UNIQUE,
    week_number         INTEGER      NOT NULL,
    track               VARCHAR(60)  NOT NULL DEFAULT 'COMBINED', -- BRITISH_ARMY, SINGAPORE_POLICE, COMBINED
    category            VARCHAR(80)  NOT NULL DEFAULT 'Combined', -- English, Mathematics, General Knowledge, IQ/Reasoning, Interview, Combined
    description         TEXT,
    duration_minutes    INTEGER      NOT NULL DEFAULT 30,
    question_pdf_url    VARCHAR(500),
    answer_pdf_url      VARCHAR(500),
    publish_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    answer_release_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    status              VARCHAR(30)  NOT NULL DEFAULT 'PUBLISHED', -- DRAFT, PUBLISHED, ARCHIVED
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_practice_sets_slug   ON practice_sets(slug);
CREATE INDEX idx_practice_sets_status ON practice_sets(status, week_number DESC);

-- 14. Practice Questions
CREATE TABLE practice_questions (
    id                  BIGSERIAL PRIMARY KEY,
    practice_set_id     BIGINT       NOT NULL REFERENCES practice_sets(id) ON DELETE CASCADE,
    question_order      INTEGER      NOT NULL DEFAULT 1,
    question_type       VARCHAR(40)  NOT NULL DEFAULT 'MCQ', -- MCQ, SHORT_ANSWER, ESSAY, INTERVIEW, PICTURE_DESCRIPTION
    question_text       TEXT         NOT NULL,
    image_url           VARCHAR(500),
    options_json        TEXT,        -- JSON array of {key:"A", text:"..."} for MCQ
    correct_option      VARCHAR(20), -- e.g. "A", "B", "C", "D"
    model_answer        TEXT,
    explanation         TEXT,
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_practice_questions_set ON practice_questions(practice_set_id, question_order);

-- 15. Student Inquiries & Consultations
CREATE TABLE inquiries (
    id                  BIGSERIAL PRIMARY KEY,
    full_name           VARCHAR(150) NOT NULL,
    age                 INTEGER,
    phone               VARCHAR(40)  NOT NULL,
    email               VARCHAR(160),
    district            VARCHAR(100),
    preferred_track     VARCHAR(80)  DEFAULT 'British Army',
    inquiry_type        VARCHAR(60)  NOT NULL DEFAULT 'CONSULTATION', -- CONSULTATION, ADMISSION, HOSTEL, GENERAL
    message             TEXT,
    status              VARCHAR(30)  NOT NULL DEFAULT 'NEW', -- NEW, CONTACTED, ENROLLED, ARCHIVED
    admin_notes         TEXT,
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_inquiries_status ON inquiries(status, created_at DESC);

-- 16. Media Assets (Direct Local Upload + Google Drive Link)
CREATE TABLE media_assets (
    id                  BIGSERIAL PRIMARY KEY,
    title               VARCHAR(180) NOT NULL,
    category            VARCHAR(60)  NOT NULL DEFAULT 'Gallery', -- Hero, Programs, Gallery, Practice PDFs, Notices, Instructors, Others
    storage_type        VARCHAR(30)  NOT NULL DEFAULT 'LOCAL_UPLOAD', -- LOCAL_UPLOAD, GOOGLE_DRIVE
    file_url            VARCHAR(600) NOT NULL,
    mime_type           VARCHAR(120),
    file_size_bytes     BIGINT,
    description         TEXT,
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_media_assets_category ON media_assets(category, created_at DESC);
