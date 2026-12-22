import axios from 'axios';
import type {
  DashboardStats,
  Inquiry,
  Instructor,
  MediaAsset,
  Notice,
  PracticeSetDetail,
  PracticeSetSummary,
  Program,
  PublicHomeData,
  SiteSettings,
  StudyResource
} from '../types';

export const api = axios.create({
  baseURL: '/api/bff',
  withCredentials: true,
  timeout: 12000
});

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export const publicApi = {
  getHome: () => api.get<ApiEnvelope<PublicHomeData>>('/public/home').then((r) => r.data.data),
  getSettings: () => api.get<ApiEnvelope<SiteSettings>>('/public/settings').then((r) => r.data.data),
  getPrograms: () => api.get<ApiEnvelope<Program[]>>('/public/programs').then((r) => r.data.data),
  getProgram: (slug: string) => api.get<ApiEnvelope<Program>>(`/public/programs/${slug}`).then((r) => r.data.data),
  getInstructors: () => api.get<ApiEnvelope<Instructor[]>>('/public/instructors').then((r) => r.data.data),
  getNotices: () => api.get<ApiEnvelope<Notice[]>>('/public/notices').then((r) => r.data.data),
  getNotice: (slug: string) => api.get<ApiEnvelope<Notice>>(`/public/notices/${slug}`).then((r) => r.data.data),
  getGallery: () => api.get<ApiEnvelope<MediaAsset[]>>('/public/gallery').then((r) => r.data.data),
  getPracticeSets: (track?: string, category?: string) =>
    api.get<ApiEnvelope<PracticeSetSummary[]>>('/public/practice', { params: { track, category } }).then((r) => r.data.data),
  getPracticeSet: (slug: string) => api.get<ApiEnvelope<PracticeSetDetail>>(`/public/practice/${slug}`).then((r) => r.data.data),
  getResources: (track?: string, category?: string) =>
    api.get<ApiEnvelope<StudyResource[]>>('/public/resources', { params: { track, category } }).then((r) => r.data.data),
  submitInquiry: (payload: Record<string, unknown>) =>
    api.post<ApiEnvelope<Inquiry>>('/public/inquiries', payload).then((r) => r.data)
};

export const adminApi = {
  login: (email: string, password: string) => api.post('/auth/login', { email, password }).then((r) => r.data),
  logout: () => api.post('/auth/logout').then((r) => r.data),
  me: () => api.get('/auth/me').then((r) => r.data.data),
  dashboard: () => api.get<ApiEnvelope<DashboardStats>>('/admin/dashboard').then((r) => r.data.data),
  list: <T,>(resource: string) => api.get<ApiEnvelope<T[]>>(`/admin/${resource}`).then((r) => r.data.data),
  create: <T,>(resource: string, data: unknown) => api.post<ApiEnvelope<T>>(`/admin/${resource}`, data).then((r) => r.data.data),
  update: <T,>(resource: string, id: number, data: unknown) => api.put<ApiEnvelope<T>>(`/admin/${resource}/${id}`, data).then((r) => r.data.data),
  remove: (resource: string, id: number) => api.delete(`/admin/${resource}/${id}`).then((r) => r.data),
  getSettings: () => api.get<ApiEnvelope<SiteSettings>>('/admin/settings').then((r) => r.data.data),
  saveSettings: (data: Partial<SiteSettings>) => api.put<ApiEnvelope<SiteSettings>>('/admin/settings', data).then((r) => r.data.data),
  listInquiries: (status = '', q = '') =>
    api.get<ApiEnvelope<Inquiry[]>>('/admin/inquiries', { params: { status, q, size: 50 } }).then((r) => r.data.data),
  updateInquiry: (id: number, status: string, adminNotes: string) =>
    api.patch(`/admin/inquiries/${id}`, { status, adminNotes }).then((r) => r.data.data),
  listMedia: (category = '', q = '') =>
    api.get<ApiEnvelope<MediaAsset[]>>('/admin/media', { params: { category, q } }).then((r) => r.data.data),
  uploadMedia: (formData: FormData) =>
    api.post('/admin/media/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data.data),
  addDriveMedia: (data: Record<string, unknown>) =>
    api.post('/admin/media/drive-link', data).then((r) => r.data.data),
  deleteMedia: (id: number) => api.delete(`/admin/media/${id}`).then((r) => r.data)
};
