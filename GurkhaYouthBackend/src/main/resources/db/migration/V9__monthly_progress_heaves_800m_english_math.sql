-- V9: 1-Month Recruit Progress Tracker (Heaves, 800m Run, English & Math)

ALTER TABLE recruit_progress_logs
    ADD COLUMN IF NOT EXISTS run_800m_seconds INT NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS english_score NUMERIC(5,2) NOT NULL DEFAULT 0,
    ADD COLUMN IF NOT EXISTS math_score NUMERIC(5,2) NOT NULL DEFAULT 0;

UPDATE recruit_progress_logs
SET run_800m_seconds = COALESCE(NULLIF(run_800m_seconds, 0), running_seconds, 0),
    english_score = CASE WHEN english_score = 0 THEN COALESCE(other_activity_score, 0) ELSE english_score END,
    math_score = CASE WHEN math_score = 0 THEN GREATEST(0, COALESCE(other_activity_score, 0) - 4) ELSE math_score END;

DELETE FROM recruit_progress_logs WHERE week_number < 1 OR week_number > 4;

DELETE FROM recruit_progress_logs a
USING recruit_progress_logs b
WHERE a.id < b.id
  AND a.member_id = b.member_id
  AND a.log_month = b.log_month
  AND a.week_number = b.week_number;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'uq_recruit_progress_member_month_week'
    ) THEN
        ALTER TABLE recruit_progress_logs
            ADD CONSTRAINT uq_recruit_progress_member_month_week UNIQUE (member_id, log_month, week_number);
    END IF;
END $$;
