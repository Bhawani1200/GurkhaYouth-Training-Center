-- ============================================================================
-- Replace slide 2 (pro1.jpg) with image1.jpeg
-- ============================================================================

UPDATE hero_slides SET image_url = '/images/image1.jpeg' WHERE display_order = 2;
