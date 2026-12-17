-- ============================================================================
-- Update Hero Carousel Slides to use local images from public/images/
-- (All images except gur.jpg: ca1.webp, gu2.webp, gur1.jpg, gur3.jpg)
-- ============================================================================

DELETE FROM hero_slides;

INSERT INTO hero_slides (
    eyebrow_label, title, subtitle, caption, image_url,
    cta_text, cta_link, secondary_cta_text, secondary_cta_link,
    display_order, is_active
) VALUES
(
    'PRE-RECRUITMENT ACADEMY • NEPAL',
    'WE BUILD FUTURE GURKHAS',
    'Disciplined physical conditioning, academic mastery, and weekly mock exams for Nepali youth aged 18–21 preparing for British Army & Singapore Police Force selection.',
    'Morning conditioning and endurance training.',
    '/images/ca1.webp',
    'Our Programs', '/programs', 'Start Weekly Practice', '/practice',
    1, TRUE
),
(
    'BRITISH ARMY & SPF TRAINING',
    'WE BUILD FUTURE GURKHAS',
    'Structured 2.4km track runs, 25kg hill doko carry, and strength conditioning led by ex-servicemen instructors.',
    'Physical readiness & doko carry drills.',
    '/images/gu2.webp',
    'Our Programs', '/programs', 'Start Weekly Practice', '/practice',
    2, TRUE
),
(
    'WEEKLY MOCK ASSESSMENTS',
    'WE BUILD FUTURE GURKHAS',
    'English, Mathematics, IQ reasoning, and mock selection board interviews tailored for Brigade of Gurkhas & SPF GC.',
    'Academic & interview preparation.',
    '/images/gur1.jpg',
    'Our Programs', '/programs', 'Start Weekly Practice', '/practice',
    3, TRUE
),
(
    'RESIDENTIAL DISCIPLINE',
    'WE BUILD FUTURE GURKHAS',
    'Focused residential hostel environment in Nepal with daily physical drills, balanced diet, and supervised study.',
    'Residential trainee batch.',
    '/images/gur3.jpg',
    'Our Programs', '/programs', 'Start Weekly Practice', '/practice',
    4, TRUE
);
