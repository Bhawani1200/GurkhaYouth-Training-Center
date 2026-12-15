const { http, adminRequest, clearAuthCookies } = require('../services/apiClient');
const fallback = require('../services/fallbackData');

async function loadPublicSettings(req, res, next) {
  try {
    const resp = await http.get('/public/settings');
    res.locals.settings = resp.data?.data || fallback.settings;
    res.locals.apiOnline = true;
  } catch {
    res.locals.settings = fallback.settings;
    res.locals.apiOnline = false;
  }
  res.locals.currentPath = req.path;
  next();
}

async function requireAdmin(req, res, next) {
  try {
    const resp = await adminRequest(req, res, { method: 'GET', url: '/auth/me' });
    res.locals.admin = resp.data.data;
    res.locals.currentPath = req.path;
    res.locals.flashSuccess = req.query.success || null;
    res.locals.flashError = req.query.error || null;
    next();
  } catch (err) {
    clearAuthCookies(res);
    return res.redirect('/admin/login?error=' + encodeURIComponent('Please sign in to access the Admin Portal.'));
  }
}

module.exports = {
  loadPublicSettings,
  requireAdmin
};
