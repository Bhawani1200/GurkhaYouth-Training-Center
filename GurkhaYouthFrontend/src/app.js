require('dotenv').config();
const path = require('path');
const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const methodOverride = require('method-override');
const rateLimit = require('express-rate-limit');
const dayjs = require('dayjs');

const publicRoutes = require('./routes/publicRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Security headers (configured to allow external Unsplash images & Google Fonts)
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));
app.use(compression());
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser(process.env.COOKIE_SECRET || 'gurkhayouth-secret'));
app.use(methodOverride('_method'));

// Static files
app.use(express.static(path.join(__dirname, '..', 'public')));

// EJS + Layouts
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));
app.use(expressLayouts);
app.set('layout', 'layouts/public');

// Global template helpers
app.locals.dayjs = dayjs;
app.locals.formatDate = (dt, fmt = 'MMM D, YYYY') => (dt ? dayjs(dt).format(fmt) : '');
app.locals.safeJsonParse = (str, def = []) => {
  try { return str ? JSON.parse(str) : def; } catch { return def; }
};

// Rate limit on public inquiry submission
const inquiryLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/inquiries', inquiryLimiter);

// Routes
app.use('/admin', adminRoutes);
app.use('/', publicRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).render('public/404', {
    title: 'Page Not Found — GurkhaYouth',
    settings: res.locals.settings || require('./services/fallbackData').settings,
    currentPath: req.path
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error('[Frontend Error]', err.message);
  res.status(500).render('public/404', {
    title: 'Something Went Wrong — GurkhaYouth',
    settings: res.locals.settings || require('./services/fallbackData').settings,
    currentPath: req.path,
    errorMessage: 'An unexpected error occurred. Please try again shortly.'
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`GurkhaYouth Frontend running at http://localhost:${PORT}`);
  });
}

module.exports = app;
