-- ============================================================================
-- GurkhaYouth Redesign Schema & Seed Updates (V3)
-- ============================================================================

-- 1. Services table (powers 01 / SERVICES)
CREATE TABLE IF NOT EXISTS services (
    id                  BIGSERIAL PRIMARY KEY,
    title               VARCHAR(160) NOT NULL,
    slug                VARCHAR(180) NOT NULL UNIQUE,
    icon_name           VARCHAR(60)  NOT NULL DEFAULT 'book',
    short_description   TEXT         NOT NULL,
    full_content_html   TEXT         NOT NULL,
    display_order       INTEGER      NOT NULL DEFAULT 0,
    is_active           BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

INSERT INTO services (title, slug, icon_name, short_description, full_content_html, display_order, is_active) VALUES
(
    'Exam preparation',
    'exam-preparation',
    'book',
    'Build your English, maths, and reasoning skills with focused exercises and timed mock papers.',
    '<h3>Structured Written Exam Coaching</h3><p>Our exam preparation curriculum is built around the exact written papers faced by British Army (Brigade of Gurkhas) and Singapore Police Force candidates.</p><ul><li>Arithmetic, ratios, percentages, speed-time-distance, and algebra drills</li><li>English grammar, comprehension passages, and essay structure</li><li>Verbal &amp; non-verbal IQ reasoning under timed exam conditions</li></ul>',
    1, TRUE
),
(
    'Fitness preparation',
    'fitness-preparation',
    'activity',
    'Build a routine for conditioning, recovery, and tracking your progress.',
    '<h3>Progressive Physical Conditioning</h3><p>Train safely from baseline fitness to peak selection standards without shin splints or overtraining.</p><ul><li>2.4km timed run pacing and aerobic base building</li><li>25kg hill doko carry mechanics and endurance</li><li>Heaves (pull-ups), jerry can carry, medicine ball throw, and recovery protocols</li></ul>',
    2, TRUE
),
(
    'Application guidance',
    'application-guidance',
    'clipboard',
    'Get help organising documents, planning your timeline, and preparing for interviews.',
    '<h3>Documentation &amp; Selection Board Readiness</h3><p>Clear, honest guidance from registration through final board interviews.</p><ul><li>Citizenship, Passport, and SEE certificate consistency checks</li><li>Intake timeline planning for ages 18–21</li><li>Recorded 1-on-1 mock selection board interviews with retired officers</li></ul>',
    3, TRUE
)
ON CONFLICT (slug) DO NOTHING;

-- 2. Testimonials table (powers 05 / TESTIMONIALS)
CREATE TABLE IF NOT EXISTS testimonials (
    id                  BIGSERIAL PRIMARY KEY,
    quote_text          TEXT         NOT NULL,
    author_name         VARCHAR(150),
    preparation_label   VARCHAR(120) NOT NULL,
    rating              INTEGER      NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
    display_order       INTEGER      NOT NULL DEFAULT 0,
    is_featured         BOOLEAN      NOT NULL DEFAULT TRUE,
    is_active           BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

INSERT INTO testimonials (quote_text, author_name, preparation_label, rating, display_order, is_featured, is_active) VALUES
(
    'Timed papers showed me where I rushed. I started checking my working before moving on.',
    'Sujan Gurung',
    'BRITISH ARMY PREPARATION',
    5, 1, TRUE, TRUE
),
(
    'Talking through the answers with my study group helped me see why I kept missing the same questions.',
    'Bikash Limbu',
    'SINGAPORE POLICE PREPARATION',
    5, 2, TRUE, TRUE
),
(
    'Practising my answers out loud helped me keep them short and give a specific example.',
    'Dipesh Rai',
    'INTERVIEW PREPARATION',
    5, 3, TRUE, TRUE
);

-- 3. Hero Slides updates (powers 00 / THE PREPARATION HUB)
ALTER TABLE hero_slides
    ADD COLUMN IF NOT EXISTS eyebrow_label VARCHAR(120) DEFAULT '00 / THE PREPARATION HUB',
    ADD COLUMN IF NOT EXISTS secondary_cta_text VARCHAR(80) DEFAULT 'View services',
    ADD COLUMN IF NOT EXISTS secondary_cta_link VARCHAR(300) DEFAULT '#services';

UPDATE hero_slides SET
    eyebrow_label = '00 / THE PREPARATION HUB',
    title = 'Your next chapter starts here.',
    subtitle = 'Prepare for the British Army or Singapore Police with practice papers, structured guidance, and a community that understands the journey.',
    cta_text = 'Explore practice papers',
    cta_link = '/practice',
    secondary_cta_text = 'View services',
    secondary_cta_link = '#services'
WHERE display_order = 1;

-- 4. Success Stories updates (powers 04 / SUCCESS STORIES)
ALTER TABLE success_stories
    ADD COLUMN IF NOT EXISTS pathway_tag VARCHAR(120),
    ADD COLUMN IF NOT EXISTS story_number VARCHAR(10),
    ADD COLUMN IF NOT EXISTS title VARCHAR(220),
    ADD COLUMN IF NOT EXISTS narrative TEXT,
    ADD COLUMN IF NOT EXISTS takeaway VARCHAR(255),
    ADD COLUMN IF NOT EXISTS display_order INTEGER NOT NULL DEFAULT 0;

UPDATE success_stories SET
    pathway_tag = 'BRITISH ARMY PATHWAY',
    story_number = '01',
    title = 'From guessing to checking every answer',
    narrative = 'A candidate builds a weekly routine around untimed maths drills, then moves to timed papers once accuracy feels familiar.',
    takeaway = 'Build accuracy before adding a timer.',
    display_order = 1
WHERE id = 1;

UPDATE success_stories SET
    pathway_tag = 'SINGAPORE POLICE PATHWAY',
    story_number = '02',
    title = 'A study group makes practice stick',
    narrative = 'Candidates meet weekly to compare answers and explain their reasoning. After each session, they pick one topic to revisit.',
    takeaway = 'Explain why an answer works.',
    display_order = 2
WHERE id = 2;

UPDATE success_stories SET
    pathway_tag = 'APPLICATION GUIDANCE',
    story_number = '03',
    title = 'An interview answer finds its focus',
    narrative = 'A candidate practises aloud twice a week, then revises each answer to focus on one specific example.',
    takeaway = 'Use one clear example per answer.',
    display_order = 3
WHERE id = 3;

-- 5. Media Assets updates (powers 03 / GALLERY)
ALTER TABLE media_assets
    ADD COLUMN IF NOT EXISTS category_label VARCHAR(100) DEFAULT 'FITNESS PREPARATION',
    ADD COLUMN IF NOT EXISTS caption_title VARCHAR(160),
    ADD COLUMN IF NOT EXISTS show_on_home BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS display_order INTEGER NOT NULL DEFAULT 0;

UPDATE media_assets SET
    category_label = 'EXAM PREPARATION',
    caption_title = 'Group study',
    show_on_home = TRUE,
    display_order = 1
WHERE id = 3;

UPDATE media_assets SET
    category_label = 'FITNESS PREPARATION',
    caption_title = 'Morning conditioning',
    show_on_home = TRUE,
    display_order = 2
WHERE id = 1;

UPDATE media_assets SET
    category_label = 'APPLICATION GUIDANCE',
    caption_title = 'Peer mentoring',
    show_on_home = TRUE,
    display_order = 3
WHERE id = 5;

-- 6. Ensure Singapore Police track has a published practice set with sample MCQ for homepage Track 02 card
INSERT INTO practice_sets (title, slug, week_number, track, category, description, duration_minutes, publish_at, answer_release_at, status)
VALUES (
    'Week 13: Singapore Police Logical Reasoning & Numeracy',
    'week-13-spf-logical-reasoning-numeracy',
    13, 'SINGAPORE_POLICE', 'IQ/Reasoning',
    'English comprehension, logical reasoning, and basic numeracy for SPF Gurkha Contingent candidates.',
    25,
    NOW() - INTERVAL '1 day',
    NOW() - INTERVAL '1 hour',
    'PUBLISHED'
)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO practice_questions (practice_set_id, question_order, question_type, question_text, options_json, correct_option, explanation)
SELECT ps.id, 1, 'MCQ',
       'What comes next in the sequence: 4, 8, 16, 32, ...?',
       '[{"key":"A","text":"48"},{"key":"B","text":"60"},{"key":"C","text":"64"},{"key":"D","text":"96"}]',
       'C',
       'Each term is multiplied by 2: 32 × 2 = 64.'
FROM practice_sets ps
WHERE ps.slug = 'week-13-spf-logical-reasoning-numeracy'
  AND NOT EXISTS (SELECT 1 FROM practice_questions pq WHERE pq.practice_set_id = ps.id);
