-- ============================================================================
-- GurkhaYouth Training Center - Realistic Nepali Demo Seed Data (V2)
-- Default Admin Login: admin@gurkhayouth.com.np / Admin@12345
-- ============================================================================

-- 1. Default Admin (BCrypt hash for 'Admin@12345' with strength 10)
INSERT INTO admins (full_name, email, password_hash, role) VALUES
('Capt. (Retd.) Narayan Gurung', 'admin@gurkhayouth.com.np', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'SUPER_ADMIN');
-- Note: Password initializer in ApplicationRunner also ensures 'Admin@12345' works cleanly on first boot.

-- 2. Site Settings
INSERT INTO site_settings (
    center_name, tagline, phone, secondary_phone, email, address,
    whatsapp_number, whatsapp_community_url, facebook_url, instagram_url, youtube_url,
    banner_enabled, banner_text, banner_link_text, banner_link_url,
    hero_kicker, hero_headline, hero_subheadline,
    stat_trainees_count, stat_trainees_label, stat_selections_count, stat_selections_label,
    pwa_banner_title, pwa_banner_subtitle
) VALUES (
    'GurkhaYouth Training Center',
    'Disciplined Pre-Recruitment Training for British Army & Singapore Police Force',
    '+977-9856012345', '+977-61-523456', 'info@gurkhayouth.com.np',
    'Amarsingh Chowk, Pokhara-10, Kaski, Gandaki Province, Nepal',
    '9779856012345', 'https://chat.whatsapp.com/GurkhaYouthNepal2026',
    'https://facebook.com/gurkhayouthnepal', 'https://instagram.com/gurkhayouthnepal', 'https://youtube.com/@gurkhayouthnepal',
    TRUE,
    'Intake 2026/27 Admissions Open — British Army & Singapore Police Force Combined Residential Batch Starting Next Month!',
    'Explore Batches', '/programs',
    '#1 Pre-Recruitment Training Center in Nepal',
    'Train with Discipline for British Army & Singapore Police Selection',
    'Structured physical conditioning, 2.4km & doko carry drills, English & Mathematics mastery, interview preparation, and pre-medical readiness for Nepali youth aged 18–21.',
    1480, 'Trainees Trained',
    342, 'Final Selections',
    'Install GurkhaYouth Web App',
    'Add GurkhaYouth to your Android or Desktop home screen for instant access to Weekly Practice Questions and official recruitment updates.'
);

-- 3. Hero Slides (3 slides)
INSERT INTO hero_slides (title, subtitle, caption, image_url, cta_text, cta_link, display_order, is_active) VALUES
(
    'Morning Doko Carry & Hill Conditioning',
    'Pokhara Hill Track Training',
    'Trainees completing timed 5km hill doko carry under ex-servicemen supervision.',
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    'Explore Physical Training', '/programs', 1, TRUE
),
(
    'English, Math & IQ Classroom Sessions',
    'Weekly Mock Assessments',
    'Focused academic coaching tailored for British Gurkha & SPF written examinations.',
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    'Try Weekly Practice', '/practice', 2, TRUE
),
(
    '2.4km Track Timing & Strength Drills',
    'Phase-by-Phase Readiness',
    'Bi-weekly timed trials tracking heaves, jerry can carry, shuttle runs, and endurance.',
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    'View Selection Guide', '/selection-guide', 3, TRUE
);

-- 4. Marquee Items
INSERT INTO marquee_items (label, display_order, is_active) VALUES
('Ex-British Gurkha & Ex-SPF Instructors', 1, TRUE),
('Daily 5:00 AM Ground & Hill Conditioning', 2, TRUE),
('25kg Doko Carry & 2.4km Timed Trials', 3, TRUE),
('Weekly Free Online Practice Sets', 4, TRUE),
('English, Mathematics & IQ Coaching', 5, TRUE),
('1-on-1 Mock Interview Panels', 6, TRUE),
('Pre-Medical & BMI Readiness Checks', 7, TRUE),
('Disciplined Residential Hostel & Diet', 8, TRUE);

-- 5. Training Programs (6 programs)
INSERT INTO programs (title, slug, track, category, batch_status, short_description, full_description, duration, fee_label, thumbnail_url, is_featured, is_archived) VALUES
(
    'British Army (Brigade of Gurkhas) Full Selection Prep',
    'british-army-full-selection-prep',
    'BRITISH_ARMY', 'British Army', 'ONGOING',
    'Comprehensive 6-month physical, academic, interview, and pre-medical preparation designed specifically for Brigade of Gurkhas Central Selection.',
    '<h3>Program Overview</h3><p>Our flagship 6-month training program covers every stage of British Army Gurkha recruitment—from Registration and Regional Selection to Central Selection in Pokhara.</p><h3>Physical Conditioning</h3><ul><li>Timed 2.4km run progression (target under 8m 30s)</li><li>25kg Doko Carry uphill conditioning (5km timed trials)</li><li>Heaves (pull-ups), mid-thigh pull, medicine ball throw, and jerry can carry</li></ul><h3>Academic & Interview</h3><ul><li>Written English comprehension, grammar, and essay writing</li><li>Mathematics (arithmetic, ratios, percentages, speed-time-distance)</li><li>Mock selection board interviews with retired officers</li></ul>',
    '6 Months', 'NPR 35,000 (Tuition)',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
    TRUE, FALSE
),
(
    'Singapore Police Force (Gurkha Contingent) Mastery',
    'singapore-police-force-gc-mastery',
    'SINGAPORE_POLICE', 'Singapore Police Force', 'ONGOING',
    'Targeted training for SPF Gurkha Contingent candidates focusing on agility, IPPT-style endurance, English communication, and situational interviews.',
    '<h3>Program Overview</h3><p>Tailored specifically for candidates aiming for the Singapore Police Force (Gurkha Contingent). Emphasizes sharp discipline, spoken English clarity, and balanced athletic endurance.</p><h3>Key Modules</h3><ul><li>2.4km endurance run, push-ups, sit-ups, and agility shuttle drills</li><li>English speaking confidence, picture description, and situational judgement</li><li>Mathematics & logical reasoning weekly mock tests</li></ul>',
    '6 Months', 'NPR 35,000 (Tuition)',
    'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80',
    TRUE, FALSE
),
(
    'Intensive Physical & Doko Carry Conditioning',
    'intensive-physical-doko-carry',
    'COMBINED', 'Physical Training', 'ONGOING',
    'Morning and evening athletic conditioning covering 2.4km pacing, hill doko carry, upper-body strength, injury prevention, and recovery.',
    '<h3>Program Overview</h3><p>Ideal for candidates who are academically confident and want structured, injury-safe physical progression led by former PTI instructors.</p><ul><li>Structured 6-day weekly periodized running & strength plan</li><li>Hill doko carry technique, posture, and pacing drills</li><li>Bi-weekly timed physical assessment report cards</li></ul>',
    '3 Months', 'NPR 15,000',
    'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
    TRUE, FALSE
),
(
    'Academic English, Mathematics & IQ Booster',
    'academic-english-math-iq-booster',
    'COMBINED', 'Academic & Math', 'UPCOMING',
    'Focused classroom & mock-test bootcamp covering SEE/Grade 10+ Mathematics, English grammar, comprehension, and non-verbal IQ reasoning.',
    '<h3>Program Overview</h3><p>Many physically strong candidates miss final selection due to written exam scores. This 12-week academic booster builds speed and accuracy under exam pressure.</p><ul><li>Daily Math problem sets with shortcut techniques</li><li>English comprehension, vocabulary, and error correction</li><li>Weekly full-length timed mock papers with individual feedback</li></ul>',
    '3 Months', 'NPR 12,000',
    'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80',
    TRUE, FALSE
),
(
    'Selection Interview & Spoken English Lab',
    'selection-interview-spoken-english-lab',
    'COMBINED', 'Interview & English', 'UPCOMING',
    'Build calm confidence for board interviews through daily spoken English drills, current affairs, body language, and recorded mock panels.',
    '<h3>Program Overview</h3><p>Designed to help trainees speak clearly, honestly, and confidently in front of British Army and SPF selection boards.</p><ul><li>Personal background, motivation, and situational question practice</li><li>Group discussion & picture description exercises</li><li>One-on-one recorded mock interviews with detailed scoring</li></ul>',
    '6 Weeks', 'NPR 8,500',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    FALSE, FALSE
),
(
    'Pre-Medical Screening & Fitness Readiness Camp',
    'pre-medical-screening-readiness-camp',
    'COMBINED', 'Pre-Medical', 'UPCOMING',
    'Comprehensive pre-selection health awareness, BMI & posture correction, vision/dental guidance, and injury rehabilitation workshops.',
    '<h3>Program Overview</h3><p>Early awareness prevents last-minute medical disqualifications. We coordinate with licensed health professionals for orientation and posture guidance.</p><ul><li>Height, weight, BMI, and body composition tracking</li><li>Flat-foot, knock-knee, dental, and ENT awareness sessions</li><li>Nutrition and hydration planning for peak selection week</li></ul>',
    '4 Weeks', 'NPR 6,000',
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80',
    FALSE, FALSE
);

-- 6. Training Packages (4 packages)
INSERT INTO packages (name, badge, price_label, duration_label, description, features_json, is_popular, display_order, is_active) VALUES
(
    'Full Residential + Hostel',
    'Most Popular',
    'NPR 18,500 / month',
    '6 Months Recommended',
    'Complete 24/7 disciplined environment with hostel accommodation, high-protein balanced meals, physical drills, and full academic coaching.',
    '["Shared disciplined hostel room & study hall","3 balanced high-protein meals + evening snack daily","Morning & evening physical + doko carry training","Daily English, Math & IQ classes","Weekly mock tests & 1-on-1 interview panels","Monthly physical & BMI progress report"]',
    TRUE, 1, TRUE
),
(
    'Day Scholar Complete',
    'Best Value',
    'NPR 7,500 / month',
    '3–6 Months',
    'For Pokhara residents commuting daily. Includes full morning physical training, daytime academic classes, and weekly mock exams.',
    '["Morning 5:00 AM physical & track conditioning","Hill doko carry & strength sessions","Full English, Mathematics & IQ classroom coaching","Weekly timed mock tests & review","Interview practice & guidance","Access to printed practice sheets"]',
    FALSE, 2, TRUE
),
(
    'Academic & Interview Only',
    'Exam Focus',
    'NPR 4,500 / month',
    '3 Months',
    'Focused classroom preparation for candidates training physically on their own who need strong written test and interview readiness.',
    '["Daily English & Mathematics classes","Non-verbal & verbal IQ reasoning drills","Weekly full-length timed mock exams","Spoken English & mock interview sessions","Personal feedback from senior instructors"]',
    FALSE, 3, TRUE
),
(
    'Final Selection Crash Camp',
    'Intensive',
    'NPR 22,000 (Flat)',
    '45 Days',
    'High-intensity pre-selection polishing camp right before Regional & Central Selection with simulated test days and recovery guidance.',
    '["Simulated Selection Day physical trials","Daily rapid-fire Math & English revision","3 formal mock selection board interviews","Taper & nutrition plan for peak performance","Optional hostel add-on available"]',
    FALSE, 4, TRUE
);

-- 7. Why Choose Us (5 pillars)
INSERT INTO why_choose_us (title, description, icon_name, display_order, is_active) VALUES
('Ex-Servicemen Instructors', 'Led by retired British Gurkha and Singapore Police Force veterans who know exact selection standards and discipline.', 'shield', 1, TRUE),
('Daily Physical & Doko Drills', 'Structured 5:00 AM track runs, hill doko carry, heaves, and strength progressions built to peak safely without overtraining.', 'dumbbell', 2, TRUE),
('Weekly Mock Tests & Practice', 'Timed weekly Math, English, IQ, and interview assessments with transparent scoring and free online practice sets.', 'clipboard', 3, TRUE),
('Disciplined Hostel & Diet', 'Clean residential hostel with fixed lights-out schedule, study hours, and protein-rich Nepali meals tailored for athletes.', 'home', 4, TRUE),
('Pre-Medical & Career Readiness', 'Early BMI, posture, dental, and fitness screening guidance plus ethical, transparent mentoring for youth aged 18–21.', 'heart', 5, TRUE);

-- 8. Instructors
INSERT INTO instructors (full_name, rank_or_role, bio, photo_url, experience_years, display_order, is_active) VALUES
('Capt. (Retd.) Narayan Gurung', 'Chief Director & Interview Mentor', '22 years of distinguished service in the Royal Gurkha Rifles. Guides trainees on leadership, discipline, and selection board interviews.', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', 12, 1, TRUE),
('Sgt. (Retd.) Bishnu Thapa Magar', 'Head Physical Training Instructor (PTI)', 'Former Physical Training Instructor specializing in 2.4km endurance pacing, hill doko carry mechanics, and injury-free strength building.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80', 10, 2, TRUE),
('Insp. (Retd.) Prem Bahadur Pun', 'SPF Track & Discipline Lead', 'Former Singapore Police Force Gurkha Contingent officer mentoring candidates on SPF physical standards, agility, and situational judgement.', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80', 9, 3, TRUE),
('Sita Adhikari, M.Ed.', 'Senior English & Mathematics Faculty', 'Dedicated academic educator with 8+ years preparing Nepali youth for defense written exams, English communication, and quantitative reasoning.', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80', 8, 4, TRUE);

-- 9. Success Stories (4 stories, including English, Romanized Nepali, Devanagari)
INSERT INTO success_stories (person_name, role_tag, selection_year, track, rating, testimonial, photo_url, is_featured, is_active) VALUES
(
    'Sujan Gurung',
    'Selected — British Army 2025',
    2025, 'BRITISH_ARMY', 5,
    'When I joined GurkhaYouth from Syangja, my 2.4km time was 10 minutes and I was nervous speaking English. Within 5 months of disciplined morning drills and weekly mock interviews, I ran 8:18 and cleared Central Selection with confidence.',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    TRUE, TRUE
),
(
    'Bikash Limbu',
    'Selected — Singapore Police Force 2025',
    2025, 'SINGAPORE_POLICE', 5,
    'GurkhaYouth ko weekly practice questions ra mock interview le malai dherai help garyo. Ex-SPF sir haru le harek sano mistake sudharna sikaunu bhayo. Proud to represent Nepal in Singapore!',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    TRUE, TRUE
),
(
    'Dipesh Rai',
    'Selected — British Army 2024',
    2024, 'BRITISH_ARMY', 5,
    'गुर्खा युथको अनुशासित होस्टेल, बिहानको डोको क्यारी र नियमित गणित–अङ्ग्रेजी अभ्यासले मेरो सपना पूरा गर्‍यो। यहाँका प्रशिक्षकहरूले शारीरिक मात्र होइन, मानसिक रूपमा पनि बलियो बनाउनुहुन्छ।',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
    TRUE, TRUE
),
(
    'Kamala Thapa (Parent)',
    'Parent of Selected Trainee — Lamjung',
    2025, 'BRITISH_ARMY', 5,
    'As a mother, I was worried about sending my 19-year-old son to Pokhara. The hostel discipline, nutritious food, and transparent monthly updates from GurkhaYouth gave our whole family peace of mind.',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    TRUE, TRUE
);

-- 10. Notices & Training Guides (3 notices)
INSERT INTO notices (title, slug, category, excerpt, content_html, thumbnail_url, published_at, status) VALUES
(
    'Intake 2026/27 Registration Checklist & Required Documents',
    'intake-2026-27-registration-checklist',
    'Recruitment Notice',
    'Essential documents every 18–21 candidate must prepare early: Nepali Citizenship, MRP/e-Passport, SEE/Grade 10 marksheet, and character certificate.',
    '<h2>Prepare Your Documents Early</h2><p>Every year, capable candidates face unnecessary stress because of minor spelling mismatches between their Citizenship Certificate and SEE Marksheet.</p><h3>Essential Document Checklist</h3><ul><li>Original Nepali Citizenship Certificate (नागरिकता प्रमाणपत्र)</li><li>Valid Machine Readable Passport (MRP) or e-Passport</li><li>SEE / SLC Grade Sheet, Character Certificate & Admit Card</li><li>Recent passport-size photographs with white background</li></ul><p><strong>Important Reminder:</strong> Official British Army and Singapore Police Force recruitment is strictly FREE, fair, and transparent. Never pay anyone promising guaranteed selection.</p>',
    'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80',
    NOW() - INTERVAL '3 days', 'PUBLISHED'
),
(
    'How to Improve Your 2.4km Run Time Safely in 12 Weeks',
    'improve-2-4km-run-time-12-weeks',
    'Training Guide',
    'A structured 12-week aerobic base, tempo intervals, and recovery blueprint used by our PTI instructors to drop 2.4km times under 8:30.',
    '<h2>Smart Running Beats Overtraining</h2><p>Running maximum effort every single morning leads to shin splints and knee pain. Follow a balanced weekly split:</p><ul><li><strong>Monday:</strong> Aerobic base run (5km easy conversational pace)</li><li><strong>Wednesday:</strong> Track intervals (6 x 400m at target race pace with 90s rest)</li><li><strong>Friday:</strong> Hill repeats or 25kg Doko Carry pacing</li><li><strong>Sunday:</strong> Rest, stretching, and mobility</li></ul><p>Always warm up for 10 minutes dynamically and hydrate well with electrolytes.</p>',
    'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=900&q=80',
    NOW() - INTERVAL '8 days', 'PUBLISHED'
),
(
    'New Residential Batch Starting Next Month — Limited Hostel Seats',
    'new-residential-batch-admissions-open',
    'Center Notice',
    'Admissions are now open for our upcoming 6-month combined British Army & SPF batch in Pokhara. Book a free physical & academic assessment.',
    '<h2>Upcoming Batch Schedule</h2><p>Our next 6-month combined batch begins on the 1st of next Nepali month at our Amarsingh Chowk, Pokhara campus.</p><p>All prospective trainees receive a complimentary baseline 2.4km timing check, BMI assessment, and diagnostic English/Math quiz before enrollment.</p>',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
    NOW() - INTERVAL '14 days', 'PUBLISHED'
);

-- 11. FAQs (8 FAQs across all 5 categories)
INSERT INTO faqs (category, question, answer, display_order, is_active) VALUES
('General', 'Is GurkhaYouth affiliated with the British Army or Singapore Police Force?', 'No. GurkhaYouth is an independent private pre-recruitment training center in Nepal. Official British Army and Singapore Police Force recruitment is strictly free, fair, and transparent—we only provide structured physical, academic, and interview training.', 1, TRUE),
('General', 'Where is GurkhaYouth located and do you accept students from outside Pokhara?', 'We are located at Amarsingh Chowk, Pokhara-10, Kaski. Over 70% of our trainees come from across Nepal (Syangja, Lamjung, Tanahun, Dharan, Jhapa, Ilam, Dang, Gulmi, and more) and stay in our supervised residential hostel.', 2, TRUE),
('Eligibility & Age', 'What is the age requirement for British Army & SPF Gurkha selection?', 'Candidates generally must be between 18 and 21 years old on the official recruitment cutoff date for the respective intake. We verify your exact date of birth during your free consultation.', 3, TRUE),
('Eligibility & Age', 'What educational qualification is required?', 'Candidates must have completed SEE (Grade 10) with minimum required grades in English and Mathematics as specified in the official intake notice for that year.', 4, TRUE),
('Physical & Medical', 'What physical events do you train for?', 'We train systematically for the 2.4km timed run, 25kg uphill doko carry (5km), heaves/pull-ups, jerry can carry, medicine ball throw, mid-thigh pull, push-ups, sit-ups, and agility shuttle drills.', 5, TRUE),
('Physical & Medical', 'Can I join if I am a complete beginner in running and pull-ups?', 'Yes! Most trainees start from scratch. We group trainees by baseline fitness so beginners build stamina and strength safely without shin splints or shoulder injuries.', 6, TRUE),
('Fees & Hostel', 'What is included in the Residential Hostel package?', 'The Residential Hostel package includes shared disciplined accommodation, 3 high-protein Nepali meals plus evening snacks, morning/evening physical drills, full academic classes, weekly mock tests, and monthly progress tracking.', 7, TRUE),
('Weekly Practice', 'Are the Weekly Practice Questions free for everyone?', 'Yes! Our Weekly Practice Questions portal is completely free and open to all Nepali youth—no login required. Answers automatically unlock on the scheduled release date each week so you can practice honestly first.', 8, TRUE);

-- 12. Weekly Practice Sets (2 sets: Week 12 unlocked, Week 13 future answer_release_at)
INSERT INTO practice_sets (title, slug, week_number, track, category, description, duration_minutes, question_pdf_url, answer_pdf_url, publish_at, answer_release_at, status) VALUES
(
    'Week 12: English, Mathematics & Interview Foundation Set',
    'week-12-english-math-interview-foundation',
    12, 'COMBINED', 'Combined',
    'Practice core arithmetic, English grammar, general knowledge about Gurkha heritage, and a real selection board interview prompt. Answers and model explanations are unlocked!',
    30,
    'https://drive.google.com/file/d/demo-week12-questions/view',
    'https://drive.google.com/file/d/demo-week12-answers/view',
    NOW() - INTERVAL '7 days',
    NOW() - INTERVAL '2 days',
    'PUBLISHED'
),
(
    'Week 13: British Army & SPF Quantitative + Situational Challenge',
    'week-13-quantitative-situational-challenge',
    13, 'BRITISH_ARMY', 'Mathematics',
    'Timed weekly challenge covering speed-time-distance, ratios, verbal reasoning, and a leadership scenario. Submit your attempt now—official answers unlock in 3 days!',
    25,
    'https://drive.google.com/file/d/demo-week13-questions/view',
    'https://drive.google.com/file/d/demo-week13-answers/view',
    NOW() - INTERVAL '1 day',
    NOW() + INTERVAL '3 days',
    'PUBLISHED'
);

-- 13. Practice Questions for Week 12 (set_id = 1) and Week 13 (set_id = 2)
INSERT INTO practice_questions (practice_set_id, question_order, question_type, question_text, options_json, correct_option, model_answer, explanation) VALUES
(
    1, 1, 'MCQ',
    'A trainee runs 2.4 km in 8 minutes. What is his average speed in kilometers per hour (km/h)?',
    '[{"key":"A","text":"15 km/h"},{"key":"B","text":"18 km/h"},{"key":"C","text":"20 km/h"},{"key":"D","text":"16.5 km/h"}]',
    'B', NULL,
    '8 minutes = 8/60 hours = 2/15 hours. Speed = Distance / Time = 2.4 / (2/15) = 2.4 × 7.5 = 18 km/h.'
),
(
    1, 2, 'MCQ',
    'Choose the grammatically correct sentence:',
    '[{"key":"A","text":"He do not know the route to the camp."},{"key":"B","text":"Neither the trainees nor the instructor were late."},{"key":"C","text":"Each of the candidates has completed the 5km doko carry."},{"key":"D","text":"She is more taller than her brother."}]',
    'C', NULL,
    '"Each" is singular and takes the singular verb "has". Option C is grammatically correct.'
),
(
    1, 3, 'MCQ',
    'यदि एउटा डोकोको तौल २५ केजी छ र प्रशिक्षार्थीले ५ किलोमिटर उकालो ४० मिनेटमा पूरा गर्छ भने, औसत गति कति मिटर प्रति मिनेट हुन्छ? (If a trainee completes 5 km in 40 minutes, what is the average speed in meters per minute?)',
    '[{"key":"A","text":"100 m/min"},{"key":"B","text":"125 m/min"},{"key":"C","text":"150 m/min"},{"key":"D","text":"120 m/min"}]',
    'B', NULL,
    '5 km = 5,000 meters. 5,000 / 40 minutes = 125 meters per minute.'
),
(
    1, 4, 'INTERVIEW',
    'Selection Board Interview Prompt: "Why do you want to join the Brigade of Gurkhas or Singapore Police Force, and what will you do if you are not selected this year?"',
    NULL, NULL,
    'Structure your answer in 3 calm parts: (1) Genuine motivation—discipline, serving with honor, supporting your family, and continuing proud Gurkha values; (2) Concrete preparation you have already done (daily training, education); (3) Resilience—if not selected, you will ask for feedback, improve weak areas, continue your studies/work, and return stronger if eligible.',
    'Selection officers look for honesty, maturity, and resilience rather than memorized speeches.'
),
(
    2, 1, 'MCQ',
    'If 12 trainees can set up a field camp in 6 hours, how many hours will 18 trainees take working at the same rate?',
    '[{"key":"A","text":"3 hours"},{"key":"B","text":"4 hours"},{"key":"C","text":"5 hours"},{"key":"D","text":"9 hours"}]',
    'B', NULL,
    'Inverse proportion: (12 × 6) / 18 = 72 / 18 = 4 hours.'
),
(
    2, 2, 'MCQ',
    'A map has a scale of 1 : 50,000. What actual ground distance in kilometers is represented by 6 cm on the map?',
    '[{"key":"A","text":"2.5 km"},{"key":"B","text":"3.0 km"},{"key":"C","text":"3.5 km"},{"key":"D","text":"5.0 km"}]',
    'B', NULL,
    '6 cm × 50,000 = 300,000 cm = 3,000 m = 3.0 km.'
),
(
    2, 3, 'SHORT_ANSWER',
    'Situational Prompt: During a timed team march, one of your teammates twists his ankle 1 km before the finish. Explain clearly what steps you would take.',
    NULL, NULL,
    '1. Immediately ensure his safety and check if he can bear weight. 2. Alert the supervising instructor/medic rather than forcing him to run on an injury. 3. Help share load or assist him steadily to safety while keeping team morale calm and disciplined.',
    'Teamwork, safety awareness, and calm communication under pressure are key traits evaluated in group tasks.'
);

-- 14. Sample Student Inquiries (5 inquiries)
INSERT INTO inquiries (full_name, age, phone, email, district, preferred_track, inquiry_type, message, status, admin_notes) VALUES
('Roshan Gurung', 19, '9846112233', 'roshan.grg@example.com', 'Syangja', 'British Army', 'ADMISSION', 'Interested in joining the next 6-month residential hostel batch.', 'NEW', NULL),
('Anil Magar', 20, '9815223344', 'anil.magar@example.com', 'Tanahun', 'Singapore Police Force', 'CONSULTATION', 'Want to check my height/BMI and 2.4km baseline this Saturday.', 'CONTACTED', 'Called on Sunday; scheduled campus visit for Saturday 7 AM.'),
('Prakash Limbu', 18, '9808334455', 'prakash.limbu@example.com', 'Dharan', 'British Army', 'HOSTEL', 'Do you have hostel seats available for Intake 2026/27?', 'NEW', NULL),
('Manoj Pun', 20, '9866445566', 'manoj.pun@example.com', 'Myagdi', 'Combined', 'ADMISSION', 'Looking for Day Scholar complete package in Pokhara.', 'ENROLLED', 'Enrolled in Morning Batch A. Fee receipt #GY-2026-041.'),
('Sandeep Rai', 19, '9842556677', NULL, 'Ilam', 'Singapore Police Force', 'GENERAL', 'Can I join Academic & Interview Only batch for 3 months?', 'CONTACTED', 'Sent fee structure on WhatsApp.');

-- 15. Sample Media Assets
INSERT INTO media_assets (title, category, storage_type, file_url, mime_type, file_size_bytes, description) VALUES
('Morning Track Sprint Session', 'Gallery', 'GOOGLE_DRIVE', 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80', 'image/jpeg', 245000, 'Trainees warming up on the Pokhara track at 5:30 AM.'),
('Strength & Pull-up Conditioning', 'Gallery', 'GOOGLE_DRIVE', 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80', 'image/jpeg', 310000, 'Upper body and heaves training block.'),
('Classroom Written Mock Exam', 'Gallery', 'GOOGLE_DRIVE', 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80', 'image/jpeg', 278000, 'Saturday full-length English & Math mock examination.'),
('Hill Endurance Conditioning', 'Gallery', 'GOOGLE_DRIVE', 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80', 'image/jpeg', 290000, 'Group conditioning session before doko carry.'),
('Team Discipline & Briefing', 'Gallery', 'GOOGLE_DRIVE', 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80', 'image/jpeg', 265000, 'Weekly review and interview preparation briefing.'),
('Week 12 Practice Question Sheet PDF', 'Practice PDFs', 'GOOGLE_DRIVE', 'https://drive.google.com/file/d/demo-week12-questions/view', 'application/pdf', 512000, 'Downloadable PDF for Week 12 practice set.');
