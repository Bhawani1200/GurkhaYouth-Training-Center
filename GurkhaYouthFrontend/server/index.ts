import 'dotenv/config';
import path from 'node:path';
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import express, { Request, Response } from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import axios, { AxiosRequestConfig } from 'axios';
import multer from 'multer';
import FormData from 'form-data';

const app = express();
const PORT = Number(process.env.PORT || 3001);
const API_BASE_URL = process.env.API_BASE_URL || 'http://127.0.0.1:8080/api/v1';

const http = axios.create({ baseURL: API_BASE_URL, timeout: 12000 });
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 15 * 1024 * 1024 } });

app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
app.use(compression());
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(process.env.COOKIE_SECRET || 'gurkhayouth-secret'));

function setAuthCookies(res: Response, authData: { accessToken: string; refreshToken: string }) {
  const isProd = process.env.NODE_ENV === 'production';
  res.cookie('gy_access_token', authData.accessToken, { httpOnly: true, sameSite: 'lax', secure: isProd, maxAge: 15 * 60 * 1000 });
  res.cookie('gy_refresh_token', authData.refreshToken, { httpOnly: true, sameSite: 'lax', secure: isProd, maxAge: 7 * 24 * 60 * 60 * 1000 });
}

async function adminForward(req: Request, res: Response, config: AxiosRequestConfig) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.toLowerCase().startsWith('bearer ')) {
    return http({ ...config, headers: { ...(config.headers || {}), Authorization: authHeader } });
  }

  const accessToken = req.cookies?.gy_access_token;
  const refreshToken = req.cookies?.gy_refresh_token;

  const callWith = (token: string) =>
    http({ ...config, headers: { ...(config.headers || {}), Authorization: `Bearer ${token}` } });

  if (accessToken) {
    try {
      return await callWith(accessToken);
    } catch (err: any) {
      if (err?.response?.status !== 401 || !refreshToken) throw err;
    }
  }
  if (!refreshToken) throw Object.assign(new Error('Unauthorized'), { status: 401 });

  const refreshResp = await http.post('/auth/refresh', { refreshToken });
  const authData = refreshResp.data.data;
  setAuthCookies(res, authData);
  return callWith(authData.accessToken);
}

// Auth BFF
app.post('/api/bff/auth/login', async (req, res) => {
  try {
    const resp = await http.post('/auth/login', req.body);
    setAuthCookies(res, resp.data.data);
    res.json({ success: true, admin: resp.data.data.admin });
  } catch (err: any) {
    res.status(err?.response?.status || 401).json(err?.response?.data || { success: false, message: 'Login failed' });
  }
});

app.post('/api/bff/auth/logout', async (req, res) => {
  try {
    if (req.cookies?.gy_refresh_token) await http.post('/auth/logout', { refreshToken: req.cookies.gy_refresh_token });
  } catch {}
  res.clearCookie('gy_access_token');
  res.clearCookie('gy_refresh_token');
  res.json({ success: true });
});

app.get('/api/bff/auth/me', async (req, res) => {
  try {
    const resp = await adminForward(req, res, { method: 'GET', url: '/auth/me' });
    res.json(resp.data);
  } catch (err: any) {
    res.status(err?.response?.status || 401).json({ success: false, message: 'Unauthorized' });
  }
});

const FALLBACK_SETTINGS = {
  centerName: 'GurkhaYouth Training Center',
  tagline: 'Disciplined Pre-Recruitment Training for British Army & Singapore Police Force',
  phone: '+977-9856012345',
  hotlinePhone: '+977-9856012345',
  supportHoursLabel: 'Call Us Now 24/7 Candidate Support',
  email: 'info@gurkhayouth.com.np',
  address: 'Amarsingh Chowk, Pokhara-10, Kaski, Nepal',
  statTraineesCount: 500,
  statTraineesLabel: 'Trainees Trained',
  statSelectionsCount: 7,
  statSelectionsLabel: 'Success Stories',
  heroKicker: 'PRE-RECRUITMENT ACADEMY • NEPAL',
  heroSubheadline:
    'Structured physical conditioning, academic coaching, and board interview preparation for young men aged 18–21.',
  recruitmentDisclaimer:
    'GurkhaYouth is an independent pre-recruitment training center. Official British Army & SPF recruitment is strictly free, fair, and transparent.'
};

const FALLBACK_HOME = {
  settings: FALLBACK_SETTINGS,
  heroSlides: [],
  highlights: [
    { id: 1, title: 'Veteran Mentorship', description: 'Real guidance from those who have stood on the selection ground and earned the cap.', iconName: 'badge', themeVariant: 'DARK', displayOrder: 1, active: true },
    { id: 2, title: 'Disciplined Daily Routine', description: 'Safe, structured daily physical activities designed to build lasting strength and responsibility.', iconName: 'dumbbell', themeVariant: 'ACCENT', displayOrder: 2, active: true },
    { id: 3, title: 'Sharpened Every Week', description: 'Free weekly mock papers and answer reviews to keep your mind as ready as your body.', iconName: 'book', themeVariant: 'DARK', displayOrder: 3, active: true }
  ],
  programs: [],
  galleryHighlights: [
    { id: 1, title: 'Morning 2.4km Drill', category: 'Drill', categoryLabel: 'Drill', captionTitle: '2.4 km Timed Track & PT Drill', locationOrBatch: 'Pokhara Track Field', storageType: 'LOCAL_UPLOAD', fileUrl: '/images/ca1.webp', imageUrl: '/images/ca1.webp', showOnHome: true, displayOrder: 1 },
    { id: 2, title: 'Academic Education', category: 'Education', categoryLabel: 'Education', captionTitle: 'English, Math & Reasoning Classes', locationOrBatch: '1st Lecture Hall', storageType: 'LOCAL_UPLOAD', fileUrl: '/images/image1.jpeg', imageUrl: '/images/image1.jpeg', showOnHome: true, displayOrder: 2 },
    { id: 3, title: 'Weekly Mock Test', category: 'Test', categoryLabel: 'Test', captionTitle: 'Saturday Written & Physical Evaluation', locationOrBatch: 'Exam Hall', storageType: 'LOCAL_UPLOAD', fileUrl: '/images/pro3.jpg', imageUrl: '/images/pro3.jpg', showOnHome: true, displayOrder: 3 },
    { id: 4, title: 'Squad Entertainment', category: 'Entertainment', categoryLabel: 'Entertainment', captionTitle: 'Team Games, Music & Hostel Bonding', locationOrBatch: 'Center Ground', storageType: 'LOCAL_UPLOAD', fileUrl: '/images/link.jpg', imageUrl: '/images/link.jpg', showOnHome: true, displayOrder: 4 },
    { id: 5, title: 'Doko Hill Hike', category: 'Hike', categoryLabel: 'Hike', captionTitle: '25 kg Doko Climb & Endurance Hike', locationOrBatch: 'Hill Trail Route', storageType: 'LOCAL_UPLOAD', fileUrl: '/images/field.jpg', imageUrl: '/images/field.jpg', showOnHome: true, displayOrder: 5 },
    { id: 6, title: 'Strength Conditioning', category: 'Conditioning', categoryLabel: 'Conditioning', captionTitle: 'Heaves, Obstacles & Core Training', locationOrBatch: 'Obstacle Yard', storageType: 'LOCAL_UPLOAD', fileUrl: '/images/pro2.jpg', imageUrl: '/images/pro2.jpg', showOnHome: true, displayOrder: 6 }
  ],
  testimonials: [],
  notices: []
};

// Public Proxy with automatic fallback when Spring Boot backend is offline
const GALLERY_FALLBACK_FILE = path.join(__dirname, 'gallery-fallback.json');

async function readFallbackGallery(): Promise<any[]> {
  try {
    const raw = await fs.readFile(GALLERY_FALLBACK_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Initialize with default highlights
  }
  return FALLBACK_HOME.galleryHighlights.map((item) => ({ ...item, active: true }));
}

async function writeFallbackGallery(items: any[]) {
  await fs.writeFile(GALLERY_FALLBACK_FILE, JSON.stringify(items, null, 2), 'utf-8');
}

app.use('/api/bff/public', async (req, res) => {
  try {
    const resp = await http({
      method: req.method as any,
      url: `/public${req.url}`,
      data: req.method !== 'GET' ? req.body : undefined
    });
    res.status(resp.status).json(resp.data);
  } catch (err: any) {
    if (!err?.response && req.method === 'GET') {
      const cleanPath = req.path.replace(/\/+$/, '') || '/';
      if (cleanPath === '/home') {
        const gallery = (await readFallbackGallery()).filter((g) => g.active !== false);
        return res.json({ success: true, data: { ...FALLBACK_HOME, galleryHighlights: gallery } });
      }
      if (cleanPath === '/settings') return res.json({ success: true, data: FALLBACK_SETTINGS });
      if (cleanPath === '/gallery') {
        const gallery = (await readFallbackGallery()).filter((g) => g.active !== false);
        return res.json({ success: true, data: gallery });
      }
      return res.json({ success: true, data: [] });
    }
    res.status(err?.response?.status || 500).json(err?.response?.data || { success: false, message: 'Backend error' });
  }
});

// Admin Media Upload
app.post('/api/bff/admin/media/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'File required' });
    const form = new FormData();
    form.append('file', req.file.buffer, { filename: req.file.originalname, contentType: req.file.mimetype });
    form.append('title', req.body.title || req.file.originalname);
    form.append('category', req.body.category || 'Gallery');
    const resp = await adminForward(req, res, { method: 'POST', url: '/admin/media/upload', data: form, headers: form.getHeaders() });
    res.json(resp.data);
  } catch (err: any) {
    const status = err?.response?.status || err?.status || 500;
    if (!err?.response && status !== 401 && req.file) {
      const ext = path.extname(req.file.originalname || '').toLowerCase() || '.jpg';
      const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;
      const uploadsDir = path.join(__dirname, '..', 'public', 'uploads');
      await fs.mkdir(uploadsDir, { recursive: true });
      await fs.writeFile(path.join(uploadsDir, safeName), req.file.buffer);
      return res.json({
        success: true,
        message: 'Saved locally to public/uploads',
        data: { fileUrl: `/uploads/${safeName}` }
      });
    }
    res.status(status).json(err?.response?.data || { success: false, message: status === 401 ? 'Session expired. Please sign in again.' : 'Upload failed' });
  }
});

// Admin CSV Export
app.get('/api/bff/admin/inquiries/export', async (req, res) => {
  try {
    const resp = await adminForward(req, res, { method: 'GET', url: '/admin/inquiries/export', responseType: 'arraybuffer' });
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename=gurkhayouth-inquiries.csv');
    res.send(Buffer.from(resp.data));
  } catch (err: any) {
    res.status(err?.response?.status || 401).send('Export failed');
  }
});

// Public Admin Auth Proxy (register & login)
app.use('/api/bff/admin/auth', async (req, res) => {
  try {
    const resp = await http({
      method: req.method as any,
      url: `/admin/auth${req.url}`,
      data: req.method !== 'GET' ? req.body : undefined
    });
    res.status(resp.status).json(resp.data);
  } catch (err: any) {
    res.status(err?.response?.status || 500).json(err?.response?.data || { success: false, message: 'Auth error' });
  }
});

// Admin Gallery Proxy with local JSON fallback when Spring Boot is offline
app.use('/api/bff/admin/gallery', async (req, res) => {
  try {
    const resp = await adminForward(req, res, {
      method: req.method as any,
      url: `/admin/gallery${req.url === '/' ? '' : req.url}`,
      data: req.method !== 'GET' ? req.body : undefined
    });
    res.status(resp.status).json(resp.data);
  } catch (err: any) {
    const status = err?.response?.status || err?.status || 500;
    if (!err?.response && status !== 401) {
      const items = await readFallbackGallery();
      const idMatch = req.path.match(/^\/(\d+)$/);
      const id = idMatch ? Number(idMatch[1]) : null;

      if (req.method === 'GET') {
        return res.json({ success: true, data: items });
      }
      if (req.method === 'POST') {
        const nextId = items.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1;
        const body = req.body || {};
        const cat = body.category || 'Drill';
        const created = {
          id: nextId,
          title: body.title || cat,
          caption: body.caption || null,
          captionTitle: body.caption || body.title || cat,
          category: cat,
          categoryLabel: cat,
          locationOrBatch: body.locationOrBatch || null,
          imageUrl: body.imageUrl,
          fileUrl: body.imageUrl,
          sortOrder: Number(body.sortOrder) || nextId,
          displayOrder: Number(body.sortOrder) || nextId,
          showOnHome: body.showOnHome !== false,
          active: body.active !== false
        };
        const updated = [created, ...items];
        await writeFallbackGallery(updated);
        return res.json({ success: true, data: created });
      }
      if ((req.method === 'PUT' || req.method === 'PATCH') && id !== null) {
        const body = req.body || {};
        const idx = items.findIndex((x) => Number(x.id) === id);
        if (idx === -1) return res.status(404).json({ success: false, message: 'Not found' });
        const cat = body.category || items[idx].category || 'Drill';
        items[idx] = {
          ...items[idx],
          ...body,
          title: body.title || cat,
          category: cat,
          categoryLabel: cat,
          captionTitle: body.caption || body.title || cat,
          fileUrl: body.imageUrl || items[idx].fileUrl,
          imageUrl: body.imageUrl || items[idx].imageUrl
        };
        await writeFallbackGallery(items);
        return res.json({ success: true, data: items[idx] });
      }
      if (req.method === 'DELETE' && id !== null) {
        const filtered = items.filter((x) => Number(x.id) !== id);
        await writeFallbackGallery(filtered);
        return res.json({ success: true, data: null });
      }
    }
    res.status(status).json(err?.response?.data || { success: false, message: status === 401 ? 'Session expired. Please sign in again.' : 'Admin API error' });
  }
});

// Generic Admin Proxy
app.use('/api/bff/admin', async (req, res) => {
  try {
    const resp = await adminForward(req, res, {
      method: req.method as any,
      url: `/admin${req.url}`,
      data: req.method !== 'GET' ? req.body : undefined
    });
    res.status(resp.status).json(resp.data);
  } catch (err: any) {
    const status = err?.response?.status || err?.status || 500;
    res.status(status).json(err?.response?.data || { success: false, message: status === 401 ? 'Session expired. Please sign in again.' : 'Admin API error' });
  }
});

// Serve built React SPA + public assets
const distDir = path.join(__dirname, '..', 'dist');
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use(express.static(distDir));
app.get('*', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`GurkhaYouth TypeScript Frontend + BFF running at http://localhost:${PORT}`);
});
