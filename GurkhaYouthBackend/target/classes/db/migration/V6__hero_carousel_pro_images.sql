-- ============================================================================
-- Keep ca1.webp and replace slides 2-4 with pro1.jpg, pro2.jpg, pro3.jpg
-- ============================================================================

UPDATE hero_slides SET image_url = '/images/ca1.webp' WHERE display_order = 1;
UPDATE hero_slides SET image_url = '/images/pro1.jpg' WHERE display_order = 2;
UPDATE hero_slides SET image_url = '/images/pro2.jpg' WHERE display_order = 3;
UPDATE hero_slides SET image_url = '/images/pro3.jpg' WHERE display_order = 4;
