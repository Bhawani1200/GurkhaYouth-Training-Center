const express = require('express');
const { body, validationResult } = require('express-validator');
const { http } = require('../services/apiClient');
const fallback = require('../services/fallbackData');
const { loadPublicSettings } = require('../middleware/authMiddleware');

const router = express.Router();
router.use(loadPublicSettings);

// 1. Homepage
router.get('/', async (req, res) => {
  let homeData;
  try {
    const resp = await http.get('/public/home');
    homeData = resp.data.data;
  } catch {
    homeData = {
      settings: fallback.settings,
      heroSlides: fallback.heroSlides,
      services: fallback.services,
      practiceTracks: fallback.practiceTracks,
      galleryHighlights: fallback.galleryHighlights,
      successStories: fallback.successStories,
      testimonials: fallback.testimonials,
      marqueeItems: fallback.marqueeItems,
      programs: fallback.programs,
      whyChooseUs: fallback.whyChooseUs,
      latestPracticeSet: fallback.practiceSets[0],
      notices: fallback.notices,
      galleryPreview: fallback.galleryPreview,
      faqs: fallback.faqs
    };
  }
  res.render('public/home', {
    title: `${homeData.settings?.centerName || 'GurkhaYouth'} — The Preparation Hub`,
    ...homeData
  });
});

// 1b. Services Catalog & Detail
router.get('/services', async (req, res) => {
  let services;
  try {
    const resp = await http.get('/public/services');
    services = resp.data.data;
  } catch {
    services = fallback.services;
  }
  res.render('public/services', {
    title: 'Preparation Services — GurkhaYouth',
    services
  });
});

router.get('/services/:slug', async (req, res) => {
  let service;
  try {
    const resp = await http.get(`/public/services/${encodeURIComponent(req.params.slug)}`);
    service = resp.data.data;
  } catch {
    service = fallback.services.find((s) => s.slug === req.params.slug);
  }
  if (!service) return res.status(404).render('public/404', { title: 'Service Not Found' });
  res.render('public/service-detail', {
    title: `${service.title} — GurkhaYouth`,
    service
  });
});

// 2. Programs Catalog & Detail
router.get('/programs', async (req, res) => {
  let programs;
  try {
    const resp = await http.get('/public/programs');
    programs = resp.data.data;
  } catch {
    programs = fallback.programs;
  }
  res.render('public/programs', {
    title: 'Training Programs — GurkhaYouth',
    programs
  });
});

router.get('/programs/:slug', async (req, res) => {
  let program;
  try {
    const resp = await http.get(`/public/programs/${encodeURIComponent(req.params.slug)}`);
    program = resp.data.data;
  } catch {
    program = fallback.programs.find((p) => p.slug === req.params.slug);
  }
  if (!program) return res.status(404).render('public/404', { title: 'Program Not Found' });
  res.render('public/program-detail', {
    title: `${program.title} — GurkhaYouth`,
    program
  });
});

// 3. Packages
router.get('/packages', async (req, res) => {
  let packages;
  try {
    const resp = await http.get('/public/packages');
    packages = resp.data.data;
  } catch {
    packages = fallback.packages;
  }
  res.render('public/packages', {
    title: 'Training Packages & Hostel Fees — GurkhaYouth',
    packages
  });
});

// 4. Selection Guide
router.get('/selection-guide', (req, res) => {
  res.render('public/selection-guide', {
    title: 'British Army & SPF Selection Guide — GurkhaYouth'
  });
});

// 5. About & Instructors
router.get('/about', async (req, res) => {
  let instructors, whyChooseUs;
  try {
    const [insResp, homeResp] = await Promise.all([
      http.get('/public/instructors'),
      http.get('/public/home')
    ]);
    instructors = insResp.data.data;
    whyChooseUs = homeResp.data.data.whyChooseUs;
  } catch {
    instructors = fallback.instructors;
    whyChooseUs = fallback.whyChooseUs;
  }
  res.render('public/about', {
    title: 'About GurkhaYouth — Ex-Servicemen Training Center',
    instructors,
    whyChooseUs
  });
});

// 6. Notices & Guides
router.get('/notices', async (req, res) => {
  let notices;
  try {
    const resp = await http.get('/public/notices');
    notices = resp.data.data;
  } catch {
    notices = fallback.notices;
  }
  res.render('public/notices', {
    title: 'Recruitment Notices & Training Guides — GurkhaYouth',
    notices
  });
});

router.get('/notices/:slug', async (req, res) => {
  let notice;
  try {
    const resp = await http.get(`/public/notices/${encodeURIComponent(req.params.slug)}`);
    notice = resp.data.data;
  } catch {
    notice = fallback.notices.find((n) => n.slug === req.params.slug);
  }
  if (!notice) return res.status(404).render('public/404', { title: 'Notice Not Found' });
  res.render('public/notice-detail', {
    title: `${notice.title} — GurkhaYouth`,
    notice
  });
});

// 7. Success Stories
router.get('/success-stories', async (req, res) => {
  let stories;
  try {
    const resp = await http.get('/public/success-stories');
    stories = resp.data.data;
  } catch {
    stories = fallback.successStories;
  }
  res.render('public/success-stories', {
    title: 'Success Stories & Selected Trainees — GurkhaYouth',
    stories
  });
});

// 8. Gallery
router.get('/gallery', async (req, res) => {
  let items;
  try {
    const resp = await http.get('/public/gallery');
    items = resp.data.data;
  } catch {
    items = fallback.galleryPreview;
  }
  res.render('public/gallery', {
    title: 'Training Gallery — GurkhaYouth',
    items
  });
});

// 9. Contact
router.get('/contact', (req, res) => {
  res.render('public/contact', {
    title: 'Contact & Book Consultation — GurkhaYouth',
    submitted: req.query.submitted === '1'
  });
});

// 10. Weekly Practice Portal
router.get('/practice', async (req, res) => {
  const { track = 'ALL', category = 'ALL' } = req.query;
  let sets;
  try {
    const resp = await http.get('/public/practice', { params: { track, category } });
    sets = resp.data.data;
  } catch {
    sets = fallback.practiceSets.filter(
      (s) =>
        (track === 'ALL' || s.track === track) &&
        (category === 'ALL' || s.category === category)
    );
  }
  res.render('public/practice-list', {
    title: 'Weekly Practice Questions — GurkhaYouth',
    sets,
    selectedTrack: track,
    selectedCategory: category
  });
});

router.get('/practice/:slug', async (req, res) => {
  let detail;
  try {
    const resp = await http.get(`/public/practice/${encodeURIComponent(req.params.slug)}`);
    detail = resp.data.data;
  } catch {
    const found = fallback.practiceSets.find((s) => s.slug === req.params.slug);
    if (found) {
      detail = { practiceSet: found, questions: found.questions || [] };
    }
  }
  if (!detail) return res.status(404).render('public/404', { title: 'Practice Set Not Found' });
  res.render('public/practice-runner', {
    title: `${detail.practiceSet.title} — Weekly Practice`,
    practiceSet: detail.practiceSet,
    questions: detail.questions
  });
});

// 11. Public Inquiry Submission (supports both AJAX modal & Contact page form)
router.post(
  '/inquiries',
  [
    body('fullName').trim().notEmpty().withMessage('Full name is required'),
    body('phone').trim().isLength({ min: 7, max: 40 }).withMessage('Valid phone number is required'),
    body('age').optional({ checkFalsy: true }).isInt({ min: 14, max: 40 }).withMessage('Age must be between 14 and 40'),
    body('email').optional({ checkFalsy: true }).isEmail().withMessage('Invalid email address')
  ],
  async (req, res) => {
    const errors = validationResult(req);
    const isJson = req.xhr || (req.headers.accept && req.headers.accept.includes('application/json'));

    if (!errors.isEmpty()) {
      if (isJson) {
        return res.status(400).json({ success: false, message: errors.array()[0].msg });
      }
      return res.redirect('/contact?error=' + encodeURIComponent(errors.array()[0].msg));
    }

    const payload = {
      fullName: req.body.fullName,
      age: req.body.age ? Number(req.body.age) : null,
      phone: req.body.phone,
      email: req.body.email || null,
      district: req.body.district || null,
      preferredTrack: req.body.preferredTrack || req.body.selectedProgram || 'British Army',
      selectedProgram: req.body.selectedProgram || req.body.preferredTrack || 'British Army',
      inquiryType: req.body.inquiryType || 'CONSULTATION',
      message: req.body.message || ''
    };

    try {
      const resp = await http.post('/public/inquiries', payload);
      if (isJson) {
        return res.status(201).json(resp.data);
      }
      return res.redirect('/contact?submitted=1');
    } catch (err) {
      const msg = err.response?.data?.message || 'Unable to submit right now. Please call us directly or try again.';
      if (isJson) {
        return res.status(err.response?.status || 503).json({ success: false, message: msg });
      }
      return res.redirect('/contact?error=' + encodeURIComponent(msg));
    }
  }
);

module.exports = router;
