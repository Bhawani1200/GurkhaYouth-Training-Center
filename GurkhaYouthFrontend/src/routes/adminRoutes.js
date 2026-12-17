const express = require('express');
const multer = require('multer');
const FormData = require('form-data');
const { http, setAuthCookies, clearAuthCookies, adminRequest } = require('../services/apiClient');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 15 * 1024 * 1024 } });

// ==================== AUTH ====================
router.get('/login', (req, res) => {
  res.render('admin/login', {
    layout: false,
    title: 'Admin Login — GurkhaYouth',
    error: req.query.error || null
  });
});

router.post('/login', async (req, res) => {
  try {
    const resp = await http.post('/auth/login', {
      email: req.body.email,
      password: req.body.password
    });
    setAuthCookies(res, resp.data.data);
    return res.redirect('/admin');
  } catch (err) {
    const msg = err.response?.data?.message || 'Invalid credentials or backend API is offline.';
    return res.redirect('/admin/login?error=' + encodeURIComponent(msg));
  }
});

router.post('/logout', async (req, res) => {
  try {
    const refreshToken = req.cookies?.gy_refresh_token;
    if (refreshToken) {
      await http.post('/auth/logout', { refreshToken });
    }
  } catch {}
  clearAuthCookies(res);
  res.redirect('/admin/login');
});

// All routes below require authenticated Admin JWT
router.use(requireAdmin);
router.use((req, res, next) => {
  res.locals.layout = 'layouts/admin';
  next();
});

// ==================== DASHBOARD ====================
router.get('/', async (req, res) => {
  try {
    const [dashResp, slidesResp, progsResp, setsResp, storiesResp] = await Promise.all([
      adminRequest(req, res, { method: 'GET', url: '/admin/dashboard' }),
      adminRequest(req, res, { method: 'GET', url: '/admin/hero-slides' }).catch(() => ({ data: { data: [] } })),
      adminRequest(req, res, { method: 'GET', url: '/admin/programs' }).catch(() => ({ data: { data: [] } })),
      adminRequest(req, res, { method: 'GET', url: '/admin/practice-sets' }).catch(() => ({ data: { data: [] } })),
      adminRequest(req, res, { method: 'GET', url: '/admin/success-stories' }).catch(() => ({ data: { data: [] } }))
    ]);

    const stats = dashResp.data.data;
    const slides = slidesResp.data.data || [];
    const progs = progsResp.data.data || [];
    const sets = setsResp.data.data || [];
    const stories = storiesResp.data.data || [];

    const recentContent = [];
    if (slides[0]) recentContent.push({ title: slides[0].title, type: 'Carousel', status: slides[0].active ? 'Published' : 'Draft', updatedAt: slides[0].updatedAt, editUrl: '/admin/hero-slides' });
    if (progs[0]) recentContent.push({ title: progs[0].title, type: 'Service', status: progs[0].archived ? 'Draft' : 'Published', updatedAt: progs[0].updatedAt, editUrl: '/admin/programs' });
    if (sets[0]) recentContent.push({ title: sets[0].title, type: 'Practice paper', status: sets[0].status === 'PUBLISHED' ? 'Published' : 'Draft', updatedAt: sets[0].updatedAt, editUrl: `/admin/practice/${sets[0].id}/questions` });
    if (stats.recentUploads && stats.recentUploads[0]) recentContent.push({ title: stats.recentUploads[0].title, type: 'Gallery', status: 'Published', updatedAt: stats.recentUploads[0].updatedAt, editUrl: '/admin/media' });
    if (stories[0]) recentContent.push({ title: `${stories[0].personName} — ${stories[0].roleTag}`, type: 'Story', status: stories[0].active ? 'Published' : 'Draft', updatedAt: stories[0].updatedAt, editUrl: '/admin/success-stories' });

    const trackCounts = {
      britishArmy: sets.filter(s => s.track === 'BRITISH_ARMY' || s.track === 'COMBINED').length,
      singaporePolice: sets.filter(s => s.track === 'SINGAPORE_POLICE' || s.track === 'COMBINED').length
    };

    res.render('admin/dashboard', {
      title: 'Overview — GurkhaYouth Admin',
      breadcrumb: 'Overview',
      stats,
      recentContent,
      trackCounts
    });
  } catch (err) {
    res.render('admin/dashboard', {
      title: 'Overview — GurkhaYouth Admin',
      breadcrumb: 'Overview',
      stats: { totalPrograms: 0, activeBatches: 0, publishedPracticeSets: 0, totalInquiries: 0, unreadInquiries: 0, successStories: 0, mediaFiles: 0, recentInquiries: [], recentUploads: [] },
      recentContent: [],
      trackCounts: { britishArmy: 0, singaporePolice: 0 },
      flashError: err.response?.data?.message || 'Could not load dashboard metrics.'
    });
  }
});

// ==================== SCHEMA-DRIVEN CONTENT CRUD ====================
const CONTENT_MODULES = {
  'hero-slides': {
    title: 'Hero Carousel Slides',
    apiPath: '/admin/hero-slides',
    columns: [
      { key: 'title', label: 'Headline' },
      { key: 'eyebrowLabel', label: 'Eyebrow' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'active', label: 'Active', type: 'bool' }
    ],
    fields: [
      { name: 'eyebrowLabel', label: 'Eyebrow Badge', type: 'text', default: '00 / THE PREPARATION HUB' },
      { name: 'title', label: 'Headline', type: 'text', required: true },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
      { name: 'imageUrl', label: 'Image URL', type: 'url', required: true },
      { name: 'ctaText', label: 'Primary CTA Text', type: 'text', default: 'Explore practice papers' },
      { name: 'ctaLink', label: 'Primary CTA Link', type: 'text', default: '/practice' },
      { name: 'secondaryCtaText', label: 'Secondary CTA Text', type: 'text', default: 'View services' },
      { name: 'secondaryCtaLink', label: 'Secondary CTA Link', type: 'text', default: '#services' },
      { name: 'displayOrder', label: 'Display Order', type: 'number', default: 1 },
      { name: 'active', label: 'Active', type: 'checkbox', default: true }
    ]
  },
  services: {
    title: 'Preparation Services (01 / SERVICES)',
    apiPath: '/admin/services',
    columns: [
      { key: 'title', label: 'Service Title' },
      { key: 'iconName', label: 'Icon' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'active', label: 'Active', type: 'bool' }
    ],
    fields: [
      { name: 'title', label: 'Service Title', type: 'text', required: true },
      { name: 'slug', label: 'Slug (optional auto)', type: 'text' },
      { name: 'iconName', label: 'Icon', type: 'select', options: ['book', 'activity', 'clipboard', 'shield', 'dumbbell'] },
      { name: 'shortDescription', label: 'Short Description (2 lines)', type: 'textarea', required: true },
      { name: 'fullContentHtml', label: 'Detail Page Content (HTML)', type: 'textarea', required: true },
      { name: 'displayOrder', label: 'Display Order', type: 'number', default: 1 },
      { name: 'active', label: 'Active', type: 'checkbox', default: true }
    ]
  },
  'highlight-pillars': {
    title: 'Hero Highlight Pillars (3-Column Strip)',
    apiPath: '/admin/highlight-pillars',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'themeVariant', label: 'Variant' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'active', label: 'Active', type: 'bool' }
    ],
    fields: [
      { name: 'title', label: 'Pillar Title', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'iconName', label: 'Icon', type: 'select', options: ['shield', 'dumbbell', 'clipboard'] },
      { name: 'themeVariant', label: 'Card Theme', type: 'select', options: ['DARK', 'ACCENT'] },
      { name: 'displayOrder', label: 'Display Order', type: 'number', default: 1 },
      { name: 'active', label: 'Active', type: 'checkbox', default: true }
    ]
  },
  testimonials: {
    title: 'Candidate Testimonials',
    apiPath: '/admin/testimonials',
    columns: [
      { key: 'authorName', label: 'Candidate' },
      { key: 'roleOrSelectionTag', label: 'Selection Tag' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'active', label: 'Active', type: 'bool' }
    ],
    fields: [
      { name: 'authorName', label: 'Candidate / Parent Name', type: 'text', required: true },
      { name: 'roleOrSelectionTag', label: 'Selection Tag (e.g. Selected — British Army 2025)', type: 'text', required: true },
      { name: 'preparationLabel', label: 'Pathway Label', type: 'text', default: 'BRITISH ARMY PREPARATION', required: true },
      { name: 'avatarUrl', label: 'Avatar Photo URL', type: 'url' },
      { name: 'quoteText', label: 'Testimonial Quote (English / Nepali)', type: 'textarea', required: true },
      { name: 'rating', label: 'Rating (1–5)', type: 'number', default: 5 },
      { name: 'displayOrder', label: 'Order', type: 'number', default: 1 },
      { name: 'featured', label: 'Featured', type: 'checkbox', default: true },
      { name: 'active', label: 'Active', type: 'checkbox', default: true }
    ]
  },
  programs: {
    title: 'Training Programs',
    apiPath: '/admin/programs',
    columns: [
      { key: 'title', label: 'Program Title' },
      { key: 'category', label: 'Category' },
      { key: 'batchStatus', label: 'Status' },
      { key: 'duration', label: 'Duration' },
      { key: 'feeLabel', label: 'Fee' }
    ],
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'slug', label: 'Slug (optional auto)', type: 'text' },
      { name: 'track', label: 'Track', type: 'select', options: ['BRITISH_ARMY', 'SINGAPORE_POLICE', 'COMBINED'], required: true },
      { name: 'category', label: 'Category', type: 'select', options: ['British Army', 'Singapore Police Force', 'Physical Training', 'Academic & Math', 'Interview & English', 'Pre-Medical'], required: true },
      { name: 'batchStatus', label: 'Batch Status', type: 'select', options: ['ONGOING', 'UPCOMING', 'COMPLETED'], required: true },
      { name: 'duration', label: 'Duration', type: 'text', required: true },
      { name: 'feeLabel', label: 'Fee Label', type: 'text', required: true },
      { name: 'thumbnailUrl', label: 'Thumbnail Image URL', type: 'url' },
      { name: 'shortDescription', label: 'Short Description', type: 'textarea', required: true },
      { name: 'fullDescription', label: 'Full Syllabus (HTML allowed)', type: 'textarea', required: true },
      { name: 'featured', label: 'Featured on Home', type: 'checkbox', default: true },
      { name: 'archived', label: 'Archived', type: 'checkbox', default: false }
    ]
  },
  packages: {
    title: 'Training Packages',
    apiPath: '/admin/packages',
    columns: [
      { key: 'name', label: 'Package Name' },
      { key: 'priceLabel', label: 'Price' },
      { key: 'durationLabel', label: 'Duration' },
      { key: 'popular', label: 'Popular', type: 'bool' },
      { key: 'active', label: 'Active', type: 'bool' }
    ],
    fields: [
      { name: 'name', label: 'Package Name', type: 'text', required: true },
      { name: 'badge', label: 'Badge (e.g. Most Popular)', type: 'text' },
      { name: 'priceLabel', label: 'Price Label', type: 'text', required: true },
      { name: 'durationLabel', label: 'Duration Label', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'featuresJson', label: 'Features JSON Array (e.g. ["Hostel","Meals"])', type: 'textarea', default: '[]' },
      { name: 'displayOrder', label: 'Order', type: 'number', default: 1 },
      { name: 'popular', label: 'Highlight as Popular', type: 'checkbox', default: false },
      { name: 'active', label: 'Active', type: 'checkbox', default: true }
    ]
  },
  'why-choose-us': {
    title: 'Why Choose Us Pillars',
    apiPath: '/admin/why-choose-us',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'iconName', label: 'Icon' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'active', label: 'Active', type: 'bool' }
    ],
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea', required: true },
      { name: 'iconName', label: 'Icon', type: 'select', options: ['shield', 'dumbbell', 'clipboard', 'home', 'heart'] },
      { name: 'displayOrder', label: 'Order', type: 'number', default: 1 },
      { name: 'active', label: 'Active', type: 'checkbox', default: true }
    ]
  },
  'marquee-items': {
    title: 'Trust Marquee Highlights',
    apiPath: '/admin/marquee-items',
    columns: [
      { key: 'label', label: 'Highlight Text' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'active', label: 'Active', type: 'bool' }
    ],
    fields: [
      { name: 'label', label: 'Highlight Label', type: 'text', required: true },
      { name: 'iconOrLogoUrl', label: 'Icon / Logo URL (optional)', type: 'url' },
      { name: 'displayOrder', label: 'Order', type: 'number', default: 1 },
      { name: 'active', label: 'Active', type: 'checkbox', default: true }
    ]
  },
  instructors: {
    title: 'Instructors & Faculty',
    apiPath: '/admin/instructors',
    columns: [
      { key: 'fullName', label: 'Name' },
      { key: 'rankOrRole', label: 'Rank / Role' },
      { key: 'experienceYears', label: 'Exp (Yrs)' },
      { key: 'active', label: 'Active', type: 'bool' }
    ],
    fields: [
      { name: 'fullName', label: 'Full Name', type: 'text', required: true },
      { name: 'rankOrRole', label: 'Rank or Role', type: 'text', required: true },
      { name: 'bio', label: 'Short Bio', type: 'textarea' },
      { name: 'photoUrl', label: 'Photo URL', type: 'url' },
      { name: 'experienceYears', label: 'Experience (Years)', type: 'number', default: 5 },
      { name: 'displayOrder', label: 'Order', type: 'number', default: 1 },
      { name: 'active', label: 'Active', type: 'checkbox', default: true }
    ]
  },
  'success-stories': {
    title: 'Success Stories (04 / SUCCESS STORIES)',
    apiPath: '/admin/success-stories',
    columns: [
      { key: 'storyNumber', label: '#' },
      { key: 'pathwayTag', label: 'Pathway Tag' },
      { key: 'title', label: 'Title' },
      { key: 'takeaway', label: 'Takeaway' },
      { key: 'active', label: 'Active', type: 'bool' }
    ],
    fields: [
      { name: 'pathwayTag', label: 'Pathway Tag (e.g. BRITISH ARMY PATHWAY)', type: 'text', required: true },
      { name: 'storyNumber', label: 'Story Number (e.g. 01)', type: 'text', default: '01' },
      { name: 'title', label: 'Story Title', type: 'text', required: true },
      { name: 'narrative', label: 'Progress Narrative', type: 'textarea', required: true },
      { name: 'takeaway', label: 'Key Takeaway (1 line)', type: 'text', required: true },
      { name: 'track', label: 'Track', type: 'select', options: ['BRITISH_ARMY', 'SINGAPORE_POLICE', 'COMBINED'], required: true },
      { name: 'displayOrder', label: 'Order', type: 'number', default: 1 },
      { name: 'featured', label: 'Featured on Home', type: 'checkbox', default: true },
      { name: 'active', label: 'Active', type: 'checkbox', default: true }
    ]
  },
  notices: {
    title: 'Notices & Training Guides',
    apiPath: '/admin/notices',
    columns: [
      { key: 'title', label: 'Title' },
      { key: 'category', label: 'Category' },
      { key: 'status', label: 'Status' },
      { key: 'publishedAt', label: 'Published', type: 'date' }
    ],
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'slug', label: 'Slug (optional)', type: 'text' },
      { name: 'category', label: 'Category', type: 'select', options: ['Recruitment Notice', 'Training Guide', 'Center Notice'], required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['PUBLISHED', 'DRAFT', 'ARCHIVED'], required: true },
      { name: 'excerpt', label: 'Short Excerpt', type: 'textarea', required: true },
      { name: 'contentHtml', label: 'Content (HTML sanitized on server)', type: 'textarea', required: true },
      { name: 'thumbnailUrl', label: 'Thumbnail URL', type: 'url' },
      { name: 'attachmentUrl', label: 'PDF Attachment URL', type: 'url' }
    ]
  },
  faqs: {
    title: 'Frequently Asked Questions',
    apiPath: '/admin/faqs',
    columns: [
      { key: 'category', label: 'Category' },
      { key: 'question', label: 'Question' },
      { key: 'displayOrder', label: 'Order' },
      { key: 'active', label: 'Active', type: 'bool' }
    ],
    fields: [
      { name: 'category', label: 'Category', type: 'select', options: ['General', 'Eligibility & Age', 'Physical & Medical', 'Fees & Hostel', 'Weekly Practice'], required: true },
      { name: 'question', label: 'Question', type: 'text', required: true },
      { name: 'answer', label: 'Answer', type: 'textarea', required: true },
      { name: 'displayOrder', label: 'Order', type: 'number', default: 1 },
      { name: 'active', label: 'Active', type: 'checkbox', default: true }
    ]
  }
};

function coercePayload(fields, body) {
  const payload = {};
  for (const f of fields) {
    if (f.type === 'checkbox') {
      payload[f.name] = body[f.name] === 'on' || body[f.name] === 'true' || body[f.name] === true;
    } else if (f.type === 'number') {
      payload[f.name] = body[f.name] !== '' && body[f.name] !== undefined ? Number(body[f.name]) : null;
    } else {
      payload[f.name] = body[f.name] !== undefined ? body[f.name] : '';
    }
  }
  return payload;
}

Object.entries(CONTENT_MODULES).forEach(([slug, cfg]) => {
  router.get(`/${slug}`, async (req, res) => {
    try {
      const resp = await adminRequest(req, res, { method: 'GET', url: cfg.apiPath });
      res.render('admin/crud-generic', {
        title: `${cfg.title} — GurkhaYouth Admin`,
        moduleSlug: slug,
        config: cfg,
        items: resp.data.data || []
      });
    } catch (err) {
      res.redirect('/admin?error=' + encodeURIComponent(err.response?.data?.message || 'Failed to load ' + cfg.title));
    }
  });

  router.post(`/${slug}`, async (req, res) => {
    try {
      const payload = coercePayload(cfg.fields, req.body);
      const id = req.body.id;
      if (id) {
        await adminRequest(req, res, { method: 'PUT', url: `${cfg.apiPath}/${id}`, data: payload });
      } else {
        await adminRequest(req, res, { method: 'POST', url: cfg.apiPath, data: payload });
      }
      res.redirect(`/admin/${slug}?success=` + encodeURIComponent('Saved successfully'));
    } catch (err) {
      res.redirect(`/admin/${slug}?error=` + encodeURIComponent(err.response?.data?.message || 'Save failed'));
    }
  });

  router.post(`/${slug}/:id/delete`, async (req, res) => {
    try {
      await adminRequest(req, res, { method: 'DELETE', url: `${cfg.apiPath}/${req.params.id}` });
      res.redirect(`/admin/${slug}?success=` + encodeURIComponent('Deleted successfully'));
    } catch (err) {
      res.redirect(`/admin/${slug}?error=` + encodeURIComponent(err.response?.data?.message || 'Delete failed'));
    }
  });
});

// ==================== WEEKLY PRACTICE HUB ====================
router.get('/practice', async (req, res) => {
  try {
    const resp = await adminRequest(req, res, { method: 'GET', url: '/admin/practice-sets' });
    res.render('admin/practice', {
      title: 'Weekly Practice Sets — GurkhaYouth Admin',
      sets: resp.data.data || []
    });
  } catch (err) {
    res.redirect('/admin?error=' + encodeURIComponent('Failed to load practice sets'));
  }
});

router.post('/practice', async (req, res) => {
  try {
    const payload = {
      title: req.body.title,
      slug: req.body.slug || null,
      weekNumber: Number(req.body.weekNumber),
      track: req.body.track,
      category: req.body.category,
      description: req.body.description,
      durationMinutes: Number(req.body.durationMinutes || 30),
      questionPdfUrl: req.body.questionPdfUrl || null,
      answerPdfUrl: req.body.answerPdfUrl || null,
      publishAt: req.body.publishAt ? new Date(req.body.publishAt).toISOString() : new Date().toISOString(),
      answerReleaseAt: req.body.answerReleaseAt ? new Date(req.body.answerReleaseAt).toISOString() : new Date().toISOString(),
      status: req.body.status || 'PUBLISHED'
    };
    if (req.body.id) {
      await adminRequest(req, res, { method: 'PUT', url: `/admin/practice-sets/${req.body.id}`, data: payload });
    } else {
      await adminRequest(req, res, { method: 'POST', url: '/admin/practice-sets', data: payload });
    }
    res.redirect('/admin/practice?success=' + encodeURIComponent('Practice set saved'));
  } catch (err) {
    res.redirect('/admin/practice?error=' + encodeURIComponent(err.response?.data?.message || 'Save failed'));
  }
});

router.post('/practice/:id/delete', async (req, res) => {
  try {
    await adminRequest(req, res, { method: 'DELETE', url: `/admin/practice-sets/${req.params.id}` });
    res.redirect('/admin/practice?success=' + encodeURIComponent('Practice set deleted'));
  } catch (err) {
    res.redirect('/admin/practice?error=' + encodeURIComponent('Delete failed'));
  }
});

router.get('/practice/:id/questions', async (req, res) => {
  try {
    const [setResp, qResp] = await Promise.all([
      adminRequest(req, res, { method: 'GET', url: `/admin/practice-sets/${req.params.id}` }),
      adminRequest(req, res, { method: 'GET', url: `/admin/practice-sets/${req.params.id}/questions` })
    ]);
    res.render('admin/practice-questions', {
      title: `Question Builder — ${setResp.data.data.title}`,
      practiceSet: setResp.data.data,
      questions: qResp.data.data || []
    });
  } catch {
    res.redirect('/admin/practice?error=' + encodeURIComponent('Practice set not found'));
  }
});

router.post('/practice/:setId/questions', async (req, res) => {
  try {
    let optionsJson = null;
    if (req.body.questionType === 'MCQ') {
      const opts = ['A', 'B', 'C', 'D']
        .filter((k) => req.body[`opt_${k}`] && req.body[`opt_${k}`].trim() !== '')
        .map((k) => ({ key: k, text: req.body[`opt_${k}`].trim() }));
      optionsJson = JSON.stringify(opts);
    }
    const payload = {
      questionOrder: Number(req.body.questionOrder || 1),
      questionType: req.body.questionType,
      questionText: req.body.questionText,
      imageUrl: req.body.imageUrl || null,
      optionsJson,
      correctOption: req.body.correctOption || null,
      modelAnswer: req.body.modelAnswer || null,
      explanation: req.body.explanation || null
    };
    if (req.body.questionId) {
      await adminRequest(req, res, { method: 'PUT', url: `/admin/practice-sets/questions/${req.body.questionId}`, data: payload });
    } else {
      await adminRequest(req, res, { method: 'POST', url: `/admin/practice-sets/${req.params.setId}/questions`, data: payload });
    }
    res.redirect(`/admin/practice/${req.params.setId}/questions?success=` + encodeURIComponent('Question saved'));
  } catch (err) {
    res.redirect(`/admin/practice/${req.params.setId}/questions?error=` + encodeURIComponent(err.response?.data?.message || 'Save failed'));
  }
});

router.post('/practice/:setId/questions/:qId/delete', async (req, res) => {
  try {
    await adminRequest(req, res, { method: 'DELETE', url: `/admin/practice-sets/questions/${req.params.qId}` });
    res.redirect(`/admin/practice/${req.params.setId}/questions?success=` + encodeURIComponent('Question deleted'));
  } catch {
    res.redirect(`/admin/practice/${req.params.setId}/questions?error=` + encodeURIComponent('Delete failed'));
  }
});

// ==================== STUDENT INQUIRIES CRM ====================
router.get('/inquiries', async (req, res) => {
  const { status = '', q = '', page = 0 } = req.query;
  try {
    const resp = await adminRequest(req, res, {
      method: 'GET',
      url: '/admin/inquiries',
      params: { status, q, page, size: 25 }
    });
    res.render('admin/inquiries', {
      title: 'Student Inquiries CRM — GurkhaYouth Admin',
      inquiries: resp.data.data || [],
      meta: resp.data.meta || { page: 0, totalPages: 1, totalElements: 0 },
      filters: { status, q }
    });
  } catch {
    res.redirect('/admin?error=' + encodeURIComponent('Failed to load inquiries'));
  }
});

router.post('/inquiries/:id', async (req, res) => {
  try {
    await adminRequest(req, res, {
      method: 'PATCH',
      url: `/admin/inquiries/${req.params.id}`,
      data: { status: req.body.status, adminNotes: req.body.adminNotes }
    });
    res.redirect('/admin/inquiries?success=' + encodeURIComponent('Inquiry updated'));
  } catch {
    res.redirect('/admin/inquiries?error=' + encodeURIComponent('Update failed'));
  }
});

router.get('/inquiries/export', async (req, res) => {
  try {
    const resp = await adminRequest(req, res, {
      method: 'GET',
      url: '/admin/inquiries/export',
      params: { status: req.query.status || '', q: req.query.q || '' },
      responseType: 'arraybuffer'
    });
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename=gurkhayouth-inquiries.csv');
    res.send(Buffer.from(resp.data));
  } catch {
    res.redirect('/admin/inquiries?error=' + encodeURIComponent('CSV export failed'));
  }
});

// ==================== MEDIA LIBRARY ====================
router.get('/media', async (req, res) => {
  const { category = '', q = '', view = 'grid' } = req.query;
  try {
    const resp = await adminRequest(req, res, {
      method: 'GET',
      url: '/admin/media',
      params: { category, q }
    });
    res.render('admin/media', {
      title: 'Media Library — GurkhaYouth Admin',
      assets: resp.data.data || [],
      filters: { category, q, view }
    });
  } catch {
    res.redirect('/admin?error=' + encodeURIComponent('Failed to load media library'));
  }
});

router.post('/media/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.redirect('/admin/media?error=' + encodeURIComponent('Please choose a file to upload'));
    const form = new FormData();
    form.append('file', req.file.buffer, { filename: req.file.originalname, contentType: req.file.mimetype });
    form.append('title', req.body.title || req.file.originalname);
    form.append('category', req.body.category || 'Gallery');
    form.append('categoryLabel', req.body.categoryLabel || 'PHYSICAL DRILL');
    form.append('captionTitle', req.body.captionTitle || req.body.title || '');
    form.append('locationOrBatch', req.body.locationOrBatch || 'Pokhara Campus');
    form.append('showOnHome', req.body.showOnHome === 'on' ? 'true' : 'false');
    form.append('description', req.body.description || '');
    await adminRequest(req, res, {
      method: 'POST',
      url: '/admin/media/upload',
      data: form,
      headers: form.getHeaders()
    });
    res.redirect('/admin/media?success=' + encodeURIComponent('File uploaded successfully'));
  } catch (err) {
    res.redirect('/admin/media?error=' + encodeURIComponent(err.response?.data?.message || 'File upload failed'));
  }
});

router.post('/media/drive-link', async (req, res) => {
  try {
    await adminRequest(req, res, {
      method: 'POST',
      url: '/admin/media/drive-link',
      data: {
        title: req.body.title,
        category: req.body.category,
        categoryLabel: req.body.categoryLabel || 'PHYSICAL DRILL',
        captionTitle: req.body.captionTitle || req.body.title,
        locationOrBatch: req.body.locationOrBatch || 'Pokhara Campus',
        showOnHome: req.body.showOnHome === 'on',
        fileUrl: req.body.fileUrl,
        mimeType: req.body.mimeType || 'image/jpeg',
        description: req.body.description || ''
      }
    });
    res.redirect('/admin/media?success=' + encodeURIComponent('Google Drive link added'));
  } catch (err) {
    res.redirect('/admin/media?error=' + encodeURIComponent(err.response?.data?.message || 'Failed to add link'));
  }
});

router.post('/media/:id/delete', async (req, res) => {
  try {
    await adminRequest(req, res, { method: 'DELETE', url: `/admin/media/${req.params.id}` });
    res.redirect('/admin/media?success=' + encodeURIComponent('Media asset deleted'));
  } catch {
    res.redirect('/admin/media?error=' + encodeURIComponent('Delete failed'));
  }
});

// ==================== SITE SETTINGS & ADMIN PROFILE ====================
router.get('/settings', async (req, res) => {
  try {
    const resp = await adminRequest(req, res, { method: 'GET', url: '/admin/settings' });
    res.render('admin/settings', {
      title: 'Site Settings — GurkhaYouth Admin',
      siteSettings: resp.data.data
    });
  } catch {
    res.redirect('/admin?error=' + encodeURIComponent('Failed to load site settings'));
  }
});

router.post('/settings', async (req, res) => {
  try {
    const payload = {
      ...req.body,
      bannerEnabled: req.body.bannerEnabled === 'on',
      statTraineesCount: Number(req.body.statTraineesCount || 0),
      statSelectionsCount: Number(req.body.statSelectionsCount || 0)
    };
    await adminRequest(req, res, { method: 'PUT', url: '/admin/settings', data: payload });
    res.redirect('/admin/settings?success=' + encodeURIComponent('Site settings updated'));
  } catch (err) {
    res.redirect('/admin/settings?error=' + encodeURIComponent(err.response?.data?.message || 'Failed to update settings'));
  }
});

router.get('/profile', (req, res) => {
  res.render('admin/profile', {
    title: 'Admin Profile — GurkhaYouth Admin'
  });
});

router.post('/profile/password', async (req, res) => {
  try {
    await adminRequest(req, res, {
      method: 'POST',
      url: '/auth/change-password',
      data: {
        currentPassword: req.body.currentPassword,
        newPassword: req.body.newPassword
      }
    });
    res.redirect('/admin/profile?success=' + encodeURIComponent('Password updated successfully'));
  } catch (err) {
    res.redirect('/admin/profile?error=' + encodeURIComponent(err.response?.data?.message || 'Password change failed'));
  }
});

module.exports = router;
