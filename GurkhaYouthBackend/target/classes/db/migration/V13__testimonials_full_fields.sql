ALTER TABLE testimonials
    ADD COLUMN IF NOT EXISTS selected_program VARCHAR(120),
    ADD COLUMN IF NOT EXISTS batch_or_rank VARCHAR(120),
    ADD COLUMN IF NOT EXISTS photo_url TEXT;

UPDATE testimonials
SET selected_program = COALESCE(selected_program, role_or_selection_tag, preparation_label, 'British Army')
WHERE selected_program IS NULL;

UPDATE testimonials
SET photo_url = COALESCE(photo_url, avatar_url)
WHERE photo_url IS NULL AND avatar_url IS NOT NULL;
