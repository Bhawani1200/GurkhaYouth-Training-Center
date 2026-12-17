// Fallback demo data used ONLY when the Spring Boot backend is unreachable during preview/offline mode.
const settings = {
  centerName: 'GurkhaYouth Training Center',
  tagline: 'Disciplined Pre-Recruitment Training for British Army & Singapore Police Force',
  phone: '+977-9856012345',
  secondaryPhone: '+977-61-523456',
  email: 'info@gurkhayouth.com.np',
  address: 'Amarsingh Chowk, Pokhara-10, Kaski, Nepal',
  whatsappNumber: '9779856012345',
  whatsappCommunityUrl: 'https://chat.whatsapp.com/GurkhaYouthNepal2026',
  facebookUrl: 'https://facebook.com/gurkhayouthnepal',
  instagramUrl: 'https://instagram.com/gurkhayouthnepal',
  youtubeUrl: 'https://youtube.com/@gurkhayouthnepal',
  bannerEnabled: true,
  bannerText: 'Intake 2026/27 Admissions Open — British Army & Singapore Police Force Combined Residential Batch Starting Soon!',
  bannerLinkText: 'Explore Batches',
  bannerLinkUrl: '/programs',
  heroKicker: '#1 Pre-Recruitment Training Center in Nepal',
  heroHeadline: 'Train with Discipline for British Army & Singapore Police Selection',
  heroSubheadline: 'Structured physical conditioning, 2.4km & doko carry drills, English & Mathematics mastery, interview preparation, and pre-medical readiness for Nepali youth aged 18–21.',
  statTraineesCount: 1480,
  statTraineesLabel: 'Trainees Trained',
  statSelectionsCount: 342,
  statSelectionsLabel: 'Final Selections',
  pwaBannerTitle: 'Install GurkhaYouth Web App',
  pwaBannerSubtitle: 'Add to your home screen for instant access to Weekly Practice Questions & official recruitment notices.'
};

const heroSlides = [
  {
    id: 1,
    eyebrowLabel: '00 / THE PREPARATION HUB',
    title: 'Your next chapter starts here.',
    subtitle: 'Prepare for the British Army or Singapore Police with practice papers, structured guidance, and a community that understands the journey.',
    imageUrl: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1800&q=85',
    ctaText: 'Explore practice papers',
    ctaLink: '/practice',
    secondaryCtaText: 'View services',
    secondaryCtaLink: '#services'
  },
  {
    id: 2,
    eyebrowLabel: '00 / THE PREPARATION HUB',
    title: 'Disciplined daily training.',
    subtitle: 'Structured physical conditioning, 2.4km & doko carry drills, and weekly mock exams led by ex-servicemen.',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1800&q=85',
    ctaText: 'Explore practice papers',
    ctaLink: '/practice',
    secondaryCtaText: 'View services',
    secondaryCtaLink: '#services'
  }
];

const services = [
  { id: 1, title: 'Exam preparation', slug: 'exam-preparation', iconName: 'book', shortDescription: 'Build your English, maths, and reasoning skills with focused exercises and timed mock papers.', fullContentHtml: '<h3>Structured Written Exam Coaching</h3><p>Arithmetic, English comprehension, and timed IQ mock papers.</p>' },
  { id: 2, title: 'Fitness preparation', slug: 'fitness-preparation', iconName: 'activity', shortDescription: 'Build a routine for conditioning, recovery, and tracking your progress.', fullContentHtml: '<h3>Progressive Physical Conditioning</h3><p>2.4km pacing, 25kg doko carry, and strength drills.</p>' },
  { id: 3, title: 'Application guidance', slug: 'application-guidance', iconName: 'clipboard', shortDescription: 'Get help organising documents, planning your timeline, and preparing for interviews.', fullContentHtml: '<h3>Documentation &amp; Selection Board Readiness</h3><p>Document checklists and 1-on-1 mock selection interviews.</p>' }
];

const practiceTracks = [
  {
    trackCode: 'BRITISH_ARMY', trackBadge: 'TRACK 01 · SAMPLE PAPER', title: 'British Army',
    description: 'English comprehension, arithmetic, and numerical reasoning.',
    sampleQuestion: { questionText: '1. A 12 km walk takes 3 hours at a steady pace. How far do you walk in 45 minutes?', options: ['2 km', '3 km', '4 km', '4.5 km'] }
  },
  {
    trackCode: 'SINGAPORE_POLICE', trackBadge: 'TRACK 02 · SAMPLE PAPER', title: 'Singapore Police',
    description: 'English comprehension, logical reasoning, and basic numeracy.',
    sampleQuestion: { questionText: '1. What comes next in the sequence: 4, 8, 16, 32, ...?', options: ['48', '60', '64', '96'] }
  }
];

const testimonials = [
  { id: 1, quoteText: 'Timed papers showed me where I rushed. I started checking my working before moving on.', preparationLabel: 'BRITISH ARMY PREPARATION' },
  { id: 2, quoteText: 'Talking through the answers with my study group helped me see why I kept missing the same questions.', preparationLabel: 'SINGAPORE POLICE PREPARATION' },
  { id: 3, quoteText: 'Practising my answers out loud helped me keep them short and give a specific example.', preparationLabel: 'INTERVIEW PREPARATION' }
];

const marqueeItems = [
  { id: 1, label: 'Ex-British Gurkha & Ex-SPF Instructors' },
  { id: 2, label: 'Daily 5:00 AM Ground & Hill Conditioning' },
  { id: 3, label: '25kg Doko Carry & 2.4km Timed Trials' },
  { id: 4, label: 'Weekly Free Online Practice Sets' },
  { id: 5, label: 'English, Mathematics & IQ Coaching' },
  { id: 6, label: '1-on-1 Mock Interview Panels' },
  { id: 7, label: 'Pre-Medical & BMI Readiness Checks' },
  { id: 8, label: 'Disciplined Residential Hostel & Diet' }
];

const programs = [
  {
    id: 1, title: 'British Army (Brigade of Gurkhas) Full Selection Prep',
    slug: 'british-army-full-selection-prep', track: 'BRITISH_ARMY', category: 'British Army',
    batchStatus: 'ONGOING', duration: '6 Months', feeLabel: 'NPR 35,000 (Tuition)',
    shortDescription: 'Comprehensive 6-month physical, academic, interview, and pre-medical preparation designed specifically for Brigade of Gurkhas Central Selection.',
    fullDescription: '<h3>Program Overview</h3><p>Our flagship 6-month training program covers every stage of British Army Gurkha recruitment.</p><ul><li>Timed 2.4km run progression (target under 8m 30s)</li><li>25kg Doko Carry uphill conditioning</li><li>Written English, Math & Mock Selection Interviews</li></ul>',
    thumbnailUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80', featured: true
  },
  {
    id: 2, title: 'Singapore Police Force (Gurkha Contingent) Mastery',
    slug: 'singapore-police-force-gc-mastery', track: 'SINGAPORE_POLICE', category: 'Singapore Police Force',
    batchStatus: 'ONGOING', duration: '6 Months', feeLabel: 'NPR 35,000 (Tuition)',
    shortDescription: 'Targeted training for SPF Gurkha Contingent candidates focusing on agility, endurance, English communication, and situational interviews.',
    fullDescription: '<h3>Program Overview</h3><p>Tailored specifically for candidates aiming for the Singapore Police Force (Gurkha Contingent).</p>',
    thumbnailUrl: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80', featured: true
  },
  {
    id: 3, title: 'Intensive Physical & Doko Carry Conditioning',
    slug: 'intensive-physical-doko-carry', track: 'COMBINED', category: 'Physical Training',
    batchStatus: 'ONGOING', duration: '3 Months', feeLabel: 'NPR 15,000',
    shortDescription: 'Morning and evening athletic conditioning covering 2.4km pacing, hill doko carry, upper-body strength, injury prevention, and recovery.',
    fullDescription: '<h3>Program Overview</h3><p>Structured 6-day weekly periodized running, doko carry, and strength plan led by former PTI instructors.</p>',
    thumbnailUrl: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80', featured: true
  },
  {
    id: 4, title: 'Academic English, Mathematics & IQ Booster',
    slug: 'academic-english-math-iq-booster', track: 'COMBINED', category: 'Academic & Math',
    batchStatus: 'UPCOMING', duration: '3 Months', feeLabel: 'NPR 12,000',
    shortDescription: 'Focused classroom & mock-test bootcamp covering SEE/Grade 10+ Mathematics, English grammar, comprehension, and non-verbal IQ reasoning.',
    fullDescription: '<h3>Program Overview</h3><p>12-week academic booster building speed and accuracy under written exam pressure.</p>',
    thumbnailUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80', featured: true
  },
  {
    id: 5, title: 'Selection Interview & Spoken English Lab',
    slug: 'selection-interview-spoken-english-lab', track: 'COMBINED', category: 'Interview & English',
    batchStatus: 'UPCOMING', duration: '6 Weeks', feeLabel: 'NPR 8,500',
    shortDescription: 'Build calm confidence for board interviews through daily spoken English drills, current affairs, body language, and recorded mock panels.',
    fullDescription: '<h3>Program Overview</h3><p>Speak clearly, honestly, and confidently in front of British Army and SPF selection boards.</p>',
    thumbnailUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80', featured: false
  },
  {
    id: 6, title: 'Pre-Medical Screening & Fitness Readiness Camp',
    slug: 'pre-medical-screening-readiness-camp', track: 'COMBINED', category: 'Pre-Medical',
    batchStatus: 'UPCOMING', duration: '4 Weeks', feeLabel: 'NPR 6,000',
    shortDescription: 'Comprehensive pre-selection health awareness, BMI & posture correction, vision/dental guidance, and injury rehabilitation workshops.',
    fullDescription: '<h3>Program Overview</h3><p>Early BMI, posture, dental, and ENT awareness sessions before official recruitment.</p>',
    thumbnailUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80', featured: false
  }
];

const packages = [
  {
    id: 1, name: 'Full Residential + Hostel', badge: 'Most Popular', priceLabel: 'NPR 18,500 / month',
    durationLabel: '6 Months Recommended', popular: true,
    description: 'Complete 24/7 disciplined environment with hostel accommodation, high-protein balanced meals, physical drills, and full academic coaching.',
    featuresJson: JSON.stringify(['Shared disciplined hostel room & study hall', '3 balanced high-protein meals + evening snack daily', 'Morning & evening physical + doko carry training', 'Daily English, Math & IQ classes', 'Weekly mock tests & 1-on-1 interview panels', 'Monthly physical & BMI progress report'])
  },
  {
    id: 2, name: 'Day Scholar Complete', badge: 'Best Value', priceLabel: 'NPR 7,500 / month',
    durationLabel: '3–6 Months', popular: false,
    description: 'For Pokhara residents commuting daily. Includes full morning physical training, daytime academic classes, and weekly mock exams.',
    featuresJson: JSON.stringify(['Morning 5:00 AM physical & track conditioning', 'Hill doko carry & strength sessions', 'Full English, Mathematics & IQ coaching', 'Weekly timed mock tests & review', 'Interview practice & printed sheets'])
  },
  {
    id: 3, name: 'Academic & Interview Only', badge: 'Exam Focus', priceLabel: 'NPR 4,500 / month',
    durationLabel: '3 Months', popular: false,
    description: 'Focused classroom preparation for candidates training physically on their own who need strong written test and interview readiness.',
    featuresJson: JSON.stringify(['Daily English & Mathematics classes', 'Non-verbal & verbal IQ reasoning drills', 'Weekly full-length timed mock exams', 'Spoken English & mock interview sessions'])
  },
  {
    id: 4, name: 'Final Selection Crash Camp', badge: 'Intensive', priceLabel: 'NPR 22,000 (Flat)',
    durationLabel: '45 Days', popular: false,
    description: 'High-intensity pre-selection polishing camp right before Regional & Central Selection with simulated test days.',
    featuresJson: JSON.stringify(['Simulated Selection Day physical trials', 'Daily rapid-fire Math & English revision', '3 formal mock selection board interviews', 'Taper & nutrition plan for peak performance'])
  }
];

const whyChooseUs = [
  { id: 1, title: 'Ex-Servicemen Instructors', description: 'Led by retired British Gurkha and Singapore Police Force veterans who know exact selection standards and discipline.', iconName: 'shield' },
  { id: 2, title: 'Daily Physical & Doko Drills', description: 'Structured 5:00 AM track runs, hill doko carry, heaves, and strength progressions built to peak safely.', iconName: 'dumbbell' },
  { id: 3, title: 'Weekly Mock Tests & Practice', description: 'Timed weekly Math, English, IQ, and interview assessments with transparent scoring and free online practice sets.', iconName: 'clipboard' },
  { id: 4, title: 'Disciplined Hostel & Diet', description: 'Clean residential hostel with fixed lights-out schedule, study hours, and protein-rich Nepali meals.', iconName: 'home' },
  { id: 5, title: 'Pre-Medical & Career Readiness', description: 'Early BMI, posture, dental, and fitness screening guidance plus ethical, transparent mentoring for youth aged 18–21.', iconName: 'heart' }
];

const instructors = [
  { id: 1, fullName: 'Capt. (Retd.) Narayan Gurung', rankOrRole: 'Chief Director & Interview Mentor', bio: '22 years in the Royal Gurkha Rifles. Mentors trainees on leadership, discipline, and selection board interviews.', photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', experienceYears: 12 },
  { id: 2, fullName: 'Sgt. (Retd.) Bishnu Thapa Magar', rankOrRole: 'Head Physical Training Instructor (PTI)', bio: 'Former PTI specializing in 2.4km endurance pacing, hill doko carry mechanics, and injury-free strength.', photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80', experienceYears: 10 },
  { id: 3, fullName: 'Insp. (Retd.) Prem Bahadur Pun', rankOrRole: 'SPF Track & Discipline Lead', bio: 'Former Singapore Police Force Gurkha Contingent officer mentoring candidates on SPF standards and interviews.', photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80', experienceYears: 9 },
  { id: 4, fullName: 'Sita Adhikari, M.Ed.', rankOrRole: 'Senior English & Mathematics Faculty', bio: '8+ years preparing Nepali youth for defense written exams, English communication, and quantitative reasoning.', photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80', experienceYears: 8 }
];

const successStories = [
  { id: 1, personName: 'Sujan Gurung', roleTag: 'Selected — British Army 2025', selectionYear: 2025, track: 'BRITISH_ARMY', rating: 5, testimonial: 'When I joined GurkhaYouth from Syangja, my 2.4km time was 10 minutes. Within 5 months of disciplined morning drills and weekly mock interviews, I ran 8:18 and cleared Central Selection.', photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80' },
  { id: 2, personName: 'Bikash Limbu', roleTag: 'Selected — Singapore Police Force 2025', selectionYear: 2025, track: 'SINGAPORE_POLICE', rating: 5, testimonial: 'GurkhaYouth ko weekly practice questions ra mock interview le malai dherai help garyo. Ex-SPF sir haru le harek sano mistake sudharna sikaunu bhayo. Proud to represent Nepal!', photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80' },
  { id: 3, personName: 'Dipesh Rai', roleTag: 'Selected — British Army 2024', selectionYear: 2024, track: 'BRITISH_ARMY', rating: 5, testimonial: 'गुर्खा युथको अनुशासित होस्टेल, बिहानको डोको क्यारी र नियमित गणित–अङ्ग्रेजी अभ्यासले मेरो सपना पूरा गर्‍यो। यहाँका प्रशिक्षकहरूले शारीरिक मात्र होइन, मानसिक रूपमा पनि बलियो बनाउनुहुन्छ।', photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80' },
  { id: 4, personName: 'Kamala Thapa (Parent)', roleTag: 'Parent of Selected Trainee — Lamjung', selectionYear: 2025, track: 'BRITISH_ARMY', rating: 5, testimonial: 'The hostel discipline, nutritious food, and transparent monthly updates from GurkhaYouth gave our whole family peace of mind.', photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80' }
];

const notices = [
  { id: 1, title: 'Intake 2026/27 Registration Checklist & Required Documents', slug: 'intake-2026-27-registration-checklist', category: 'Recruitment Notice', excerpt: 'Essential documents every 18–21 candidate must prepare early: Nepali Citizenship, MRP/e-Passport, SEE marksheet, and character certificate.', contentHtml: '<h2>Prepare Your Documents Early</h2><p>Ensure exact name and date-of-birth consistency across your Citizenship, Passport, and SEE certificates.</p><ul><li>Original Nepali Citizenship (नागरिकता प्रमाणपत्र)</li><li>Valid MRP or e-Passport</li><li>SEE Grade Sheet & Character Certificate</li></ul>', thumbnailUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80', publishedAt: new Date(Date.now() - 3 * 86400000).toISOString() },
  { id: 2, title: 'How to Improve Your 2.4km Run Time Safely in 12 Weeks', slug: 'improve-2-4km-run-time-12-weeks', category: 'Training Guide', excerpt: 'A structured 12-week aerobic base, tempo intervals, and recovery blueprint used by our PTI instructors to drop 2.4km times under 8:30.', contentHtml: '<h2>Smart Running Beats Overtraining</h2><p>Combine aerobic base runs, 400m track intervals, and hill doko carry with proper recovery.</p>', thumbnailUrl: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=900&q=80', publishedAt: new Date(Date.now() - 8 * 86400000).toISOString() },
  { id: 3, title: 'New Residential Batch Starting Next Month — Limited Hostel Seats', slug: 'new-residential-batch-admissions-open', category: 'Center Notice', excerpt: 'Admissions are now open for our upcoming 6-month combined British Army & SPF batch in Pokhara.', contentHtml: '<h2>Upcoming Batch Schedule</h2><p>All prospective trainees receive a complimentary baseline 2.4km timing check and diagnostic quiz.</p>', thumbnailUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80', publishedAt: new Date(Date.now() - 14 * 86400000).toISOString() }
];

const faqs = [
  { id: 1, category: 'General', question: 'Is GurkhaYouth affiliated with the British Army or Singapore Police Force?', answer: 'No. GurkhaYouth is an independent private pre-recruitment training center in Nepal. Official British Army and Singapore Police Force recruitment is strictly free, fair, and transparent.' },
  { id: 2, category: 'General', question: 'Where is GurkhaYouth located?', answer: 'We are located at Amarsingh Chowk, Pokhara-10, Kaski, with residential hostel facilities for trainees from across Nepal.' },
  { id: 3, category: 'Eligibility & Age', question: 'What is the age requirement for British Army & SPF selection?', answer: 'Candidates generally must be between 18 and 21 years old on the official intake cutoff date.' },
  { id: 4, category: 'Eligibility & Age', question: 'What educational qualification is required?', answer: 'Candidates must have completed SEE (Grade 10) with required minimum grades in English and Mathematics.' },
  { id: 5, category: 'Physical & Medical', question: 'What physical events do you train for?', answer: '2.4km timed run, 25kg uphill doko carry (5km), heaves/pull-ups, jerry can carry, medicine ball throw, push-ups, sit-ups, and agility drills.' },
  { id: 6, category: 'Fees & Hostel', question: 'What is included in the Residential Hostel package?', answer: 'Shared hostel accommodation, 3 high-protein meals + snacks, morning/evening physical drills, academic classes, weekly mock tests, and monthly progress tracking.' },
  { id: 7, category: 'Weekly Practice', question: 'Are the Weekly Practice Questions free for everyone?', answer: 'Yes! Completely free with no login required. Answers unlock automatically on the scheduled release timestamp.' }
];

const galleryPreview = [
  { id: 1, title: 'Morning Track Sprint Session', category: 'Gallery', fileUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80', description: 'Trainees warming up on the Pokhara track at 5:30 AM.' },
  { id: 2, title: 'Strength & Pull-up Conditioning', category: 'Gallery', fileUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80', description: 'Upper body and heaves training block.' },
  { id: 3, title: 'Classroom Written Mock Exam', category: 'Gallery', fileUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80', description: 'Saturday full-length English & Math mock examination.' },
  { id: 4, title: 'Hill Endurance Conditioning', category: 'Gallery', fileUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80', description: 'Group conditioning session before doko carry.' },
  { id: 5, title: 'Team Discipline & Briefing', category: 'Gallery', fileUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80', description: 'Weekly review and interview preparation briefing.' }
];

const practiceSets = [
  {
    id: 2,
    title: 'Week 13: British Army & SPF Quantitative + Situational Challenge',
    slug: 'week-13-quantitative-situational-challenge',
    weekNumber: 13, track: 'BRITISH_ARMY', category: 'Mathematics',
    description: 'Timed weekly challenge covering speed-time-distance, ratios, verbal reasoning, and a leadership scenario. Official answers unlock soon!',
    durationMinutes: 25,
    questionPdfUrl: 'https://drive.google.com/file/d/demo-week13-questions/view',
    answerPdfUrl: null,
    publishAt: new Date(Date.now() - 86400000).toISOString(),
    answerReleaseAt: new Date(Date.now() + 3 * 86400000).toISOString(),
    answersUnlocked: false,
    questionCount: 3,
    questions: [
      { id: 5, questionOrder: 1, questionType: 'MCQ', questionText: 'If 12 trainees can set up a field camp in 6 hours, how many hours will 18 trainees take working at the same rate?', optionsJson: JSON.stringify([{ key: 'A', text: '3 hours' }, { key: 'B', text: '4 hours' }, { key: 'C', text: '5 hours' }, { key: 'D', text: '9 hours' }]), correctOption: null, modelAnswer: null, explanation: null },
      { id: 6, questionOrder: 2, questionType: 'MCQ', questionText: 'A map has a scale of 1 : 50,000. What actual ground distance in kilometers is represented by 6 cm on the map?', optionsJson: JSON.stringify([{ key: 'A', text: '2.5 km' }, { key: 'B', text: '3.0 km' }, { key: 'C', text: '3.5 km' }, { key: 'D', text: '5.0 km' }]), correctOption: null, modelAnswer: null, explanation: null },
      { id: 7, questionOrder: 3, questionType: 'SHORT_ANSWER', questionText: 'Situational Prompt: During a timed team march, one of your teammates twists his ankle 1 km before the finish. Explain clearly what steps you would take.', optionsJson: null, correctOption: null, modelAnswer: null, explanation: null }
    ]
  },
  {
    id: 1,
    title: 'Week 12: English, Mathematics & Interview Foundation Set',
    slug: 'week-12-english-math-interview-foundation',
    weekNumber: 12, track: 'COMBINED', category: 'Combined',
    description: 'Practice core arithmetic, English grammar, Nepali math word problems, and a real selection board interview prompt. Answers & explanations are unlocked!',
    durationMinutes: 30,
    questionPdfUrl: 'https://drive.google.com/file/d/demo-week12-questions/view',
    answerPdfUrl: 'https://drive.google.com/file/d/demo-week12-answers/view',
    publishAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    answerReleaseAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    answersUnlocked: true,
    questionCount: 4,
    questions: [
      { id: 1, questionOrder: 1, questionType: 'MCQ', questionText: 'A trainee runs 2.4 km in 8 minutes. What is his average speed in kilometers per hour (km/h)?', optionsJson: JSON.stringify([{ key: 'A', text: '15 km/h' }, { key: 'B', text: '18 km/h' }, { key: 'C', text: '20 km/h' }, { key: 'D', text: '16.5 km/h' }]), correctOption: 'B', modelAnswer: null, explanation: '8 minutes = 8/60 hours = 2/15 hours. Speed = 2.4 / (2/15) = 18 km/h.' },
      { id: 2, questionOrder: 2, questionType: 'MCQ', questionText: 'Choose the grammatically correct sentence:', optionsJson: JSON.stringify([{ key: 'A', text: 'He do not know the route to the camp.' }, { key: 'B', text: 'Neither the trainees nor the instructor were late.' }, { key: 'C', text: 'Each of the candidates has completed the 5km doko carry.' }, { key: 'D', text: 'She is more taller than her brother.' }]), correctOption: 'C', modelAnswer: null, explanation: '"Each" is singular and takes the singular verb "has".' },
      { id: 3, questionOrder: 3, questionType: 'MCQ', questionText: 'यदि एउटा डोकोको तौल २५ केजी छ र प्रशिक्षार्थीले ५ किलोमिटर उकालो ४० मिनेटमा पूरा गर्छ भने, औसत गति कति मिटर प्रति मिनेट हुन्छ?', optionsJson: JSON.stringify([{ key: 'A', text: '100 m/min' }, { key: 'B', text: '125 m/min' }, { key: 'C', text: '150 m/min' }, { key: 'D', text: '120 m/min' }]), correctOption: 'B', modelAnswer: null, explanation: '5 km = 5,000 meters. 5,000 / 40 minutes = 125 meters per minute.' },
      { id: 4, questionOrder: 4, questionType: 'INTERVIEW', questionText: 'Selection Board Interview Prompt: "Why do you want to join the Brigade of Gurkhas or Singapore Police Force, and what will you do if you are not selected this year?"', optionsJson: null, correctOption: null, modelAnswer: 'Structure your answer in 3 calm parts: (1) Genuine motivation—discipline, serving with honor, supporting family; (2) Concrete preparation already completed; (3) Resilience—ask for feedback, improve weak areas, continue education/work, and return stronger if eligible.', explanation: 'Selection officers look for honesty, maturity, and resilience rather than memorized speeches.' }
    ]
  }
];

const highlights = [
  { id: 1, title: 'Ex-Servicemen Instructors', description: 'Authentic British Army & SPF physical and interview coaching.', iconName: 'shield', themeVariant: 'DARK' },
  { id: 2, title: 'Daily Physical Drills', description: 'Doko carry, 2.4km run, heaves, and pre-medical conditioning.', iconName: 'dumbbell', themeVariant: 'ACCENT' },
  { id: 3, title: 'Weekly Practice Tests', description: 'Free weekly online MCQs, mock papers, and model answers.', iconName: 'clipboard', themeVariant: 'DARK' }
];

module.exports = {
  settings,
  heroSlides,
  highlights,
  services,
  practiceTracks,
  testimonials,
  marqueeItems,
  programs,
  packages,
  whyChooseUs,
  instructors,
  successStories,
  notices,
  faqs,
  galleryPreview,
  galleryHighlights: galleryPreview.slice(0, 3),
  practiceSets
};
