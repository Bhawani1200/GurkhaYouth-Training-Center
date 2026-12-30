CREATE TABLE IF NOT EXISTS gallery_items (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(180) NOT NULL,
    caption VARCHAR(255),
    category VARCHAR(80) NOT NULL DEFAULT 'Drill',
    location_or_batch VARCHAR(140),
    image_url TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    show_on_home BOOLEAN NOT NULL DEFAULT TRUE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO gallery_items (title, caption, category, location_or_batch, image_url, sort_order, show_on_home, is_active)
SELECT * FROM (
    VALUES
        ('Morning 2.4km Drill', '2.4 km Timed Track & PT Drill', 'Drill', 'Pokhara Track Field', '/images/ca1.webp', 1, TRUE, TRUE),
        ('Academic Education', 'English, Math & Reasoning Classes', 'Education', '1st Lecture Hall', '/images/image1.jpeg', 2, TRUE, TRUE),
        ('Weekly Mock Test', 'Saturday Written & Physical Evaluation', 'Test', 'Exam Hall', '/images/pro3.jpg', 3, TRUE, TRUE),
        ('Squad Entertainment', 'Team Games, Music & Hostel Bonding', 'Entertainment', 'Center Ground', '/images/link.jpg', 4, TRUE, TRUE),
        ('Doko Hill Hike', '25 kg Doko Climb & Endurance Hike', 'Hike', 'Hill Trail Route', '/images/field.jpg', 5, TRUE, TRUE),
        ('Strength Conditioning', 'Heaves, Obstacles & Core Training', 'Conditioning', 'Obstacle Yard', '/images/pro2.jpg', 6, TRUE, TRUE)
) AS seed(title, caption, category, location_or_batch, image_url, sort_order, show_on_home, is_active)
WHERE NOT EXISTS (SELECT 1 FROM gallery_items LIMIT 1);
