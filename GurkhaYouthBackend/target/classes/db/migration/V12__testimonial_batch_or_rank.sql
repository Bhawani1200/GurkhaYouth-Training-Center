ALTER TABLE testimonials
    ADD COLUMN IF NOT EXISTS batch_or_rank VARCHAR(160);
