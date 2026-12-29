ALTER TABLE site_settings
    ADD COLUMN IF NOT EXISTS testimonials_bg_url TEXT DEFAULT '/images/field.jpg';

UPDATE site_settings
SET testimonials_bg_url = '/images/field.jpg'
WHERE testimonials_bg_url IS NULL;
