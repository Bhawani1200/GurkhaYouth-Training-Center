import axios from 'axios';
import type {
  DashboardStats,
  GalleryItem,
  Inquiry,
  Instructor,
  MediaAsset,
  Notice,
  PracticeSetDetail,
  PracticeSetSummary,
  Program,
  PublicHomeData,
  SiteSettings,
  StudyResource,
  Testimonial
} from '../types';

export const api = axios.create({
  baseURL: '/api/bff',
  withCredentials: true,
  timeout: 12000
});

api.interceptors.request.use((config) => {
  const url = config.url || '';
  if (url.startsWith('/admin') && !url.startsWith('/admin/auth/')) {
    const token = localStorage.getItem('gy_admin_token');
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const url = error?.config?.url || '';
    if ((status === 401 || status === 403) && url.startsWith('/admin') && !url.startsWith('/admin/auth/')) {
      localStorage.removeItem('gy_admin_token');
      localStorage.removeItem('gy_admin_user');
      if (typeof window !== 'undefined' && window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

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
  getTestimonials: () => api.get<ApiEnvelope<Testimonial[]>>('/public/testimonials').then((r) => r.data.data),
  getNotices: () => api.get<ApiEnvelope<Notice[]>>('/public/notices').then((r) => r.data.data),
  getNotice: (slug: string) => api.get<ApiEnvelope<Notice>>(`/public/notices/${slug}`).then((r) => r.data.data),
  getGallery: (category?: string) =>
    api.get<ApiEnvelope<GalleryItem[]>>('/public/gallery', { params: category ? { category } : undefined }).then((r) => r.data.data),
  getPracticeSets: (track?: string, category?: string) =>
    api.get<ApiEnvelope<PracticeSetSummary[]>>('/public/practice', { params: { track, category } }).then((r) => r.data.data),
  getPracticeSet: (slug: string) => api.get<ApiEnvelope<PracticeSetDetail>>(`/public/practice/${slug}`).then((r) => r.data.data),
  getWeeklyPapers: (force?: string) =>
    api.get<ApiEnvelope<any[]>>('/public/weekly-papers', { params: { force } }).then((r) => r.data.data),
  getResources: (track?: string, category?: string) =>
    api.get<ApiEnvelope<StudyResource[]>>('/public/resources', { params: { track, category } }).then((r) => r.data.data),
  submitInquiry: (payload: Record<string, unknown>) =>
    api.post<ApiEnvelope<Inquiry>>('/public/inquiries', payload).then((r) => r.data)
};

export const adminApi = {
  registerAuth: (username: string, password: string) =>
    api.post('/admin/auth/register', { username, password }).then((r) => r.data),
  loginAuth: (username: string, password: string) =>
    api.post('/admin/auth/login', { username, password }).then((r) => r.data),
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
  deleteMedia: (id: number) => api.delete(`/admin/media/${id}`).then((r) => r.data),
  // Sedap Admin Dashboard & Tracker Endpoints
  summary: () => api.get<ApiEnvelope<any>>('/admin/dashboard/summary').then((r) => r.data.data),
  listMembers: (params?: { targetForce?: string; status?: string; batchName?: string; bloodType?: string; gender?: string; q?: string }) =>
    api.get<ApiEnvelope<any[]>>('/admin/members', { params }).then((r) => r.data.data),
  getMemberDetail: (id: number) => api.get<ApiEnvelope<any>>(`/admin/members/${id}`).then((r) => r.data.data),
  createMember: (data: any) => api.post<ApiEnvelope<any>>('/admin/members', data).then((r) => r.data.data),
  updateMember: (id: number, data: any) => api.put<ApiEnvelope<any>>(`/admin/members/${id}`, data).then((r) => r.data.data),
  deleteMember: (id: number) => api.delete(`/admin/members/${id}`).then((r) => r.data),
  logProgress: (data: any) => api.post<ApiEnvelope<any>>('/admin/progress', data).then((r) => r.data.data),
  getMonthlyProgress: (month: string, batch = '', force = '') =>
    api.get<ApiEnvelope<any[]>>('/admin/progress/monthly', { params: { month, batch, force } }).then((r) => r.data.data),
  sendAllProgress: (month: string) =>
    api.post<ApiEnvelope<any>>('/admin/progress/send-all', null, { params: { month } }).then((r) => r.data.data),
  deleteProgressLog: (id: number) => api.delete(`/admin/progress/${id}`).then((r) => r.data),
  markInquiryRead: (id: number) => api.patch<ApiEnvelope<any>>(`/admin/inquiries/${id}/read`).then((r) => r.data.data),
  updateInquiryStatus: (id: number, status: string, adminNote: string) =>
    api.patch<ApiEnvelope<any>>(`/admin/inquiries/${id}/status`, { status, adminNote }).then((r) => r.data.data),
  listWeeklyPapers: () => api.get<ApiEnvelope<any[]>>('/admin/weekly-papers').then((r) => r.data.data),
  createWeeklyPaper: (data: any) => api.post<ApiEnvelope<any>>('/admin/weekly-papers', data).then((r) => r.data.data),
  updateWeeklyPaper: (id: number, data: any) => api.put<ApiEnvelope<any>>(`/admin/weekly-papers/${id}`, data).then((r) => r.data.data),
  deleteWeeklyPaper: (id: number) => api.delete(`/admin/weekly-papers/${id}`).then((r) => r.data),
  listWeeklyTests: () => api.get<ApiEnvelope<any[]>>('/admin/weekly-tests').then((r) => r.data.data),
  createWeeklyTest: (data: any) => api.post<ApiEnvelope<any>>('/admin/weekly-tests', data).then((r) => r.data.data),
  updateWeeklyTest: (id: number, data: any) => api.put<ApiEnvelope<any>>(`/admin/weekly-tests/${id}`, data).then((r) => r.data.data),
  deleteWeeklyTest: (id: number) => api.delete(`/admin/weekly-tests/${id}`).then((r) => r.data),
  listWeeklyQuestions: (setId: number) => api.get<ApiEnvelope<any[]>>(`/admin/weekly-tests/${setId}/questions`).then((r) => r.data.data),
  addWeeklyQuestion: (setId: number, data: any) => api.post<ApiEnvelope<any>>(`/admin/weekly-tests/${setId}/questions`, data).then((r) => r.data.data),
  importWeeklyCsv: (setId: number, file: File) => {
    const form = new FormData();
    form.append('file', file);
    return api.post<ApiEnvelope<any[]>>(`/admin/weekly-tests/${setId}/import-csv`, form, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data.data);
  },
  listBlogs: () => api.get<ApiEnvelope<any[]>>('/admin/blogs').then((r) => r.data.data),
  createBlog: (data: any) => api.post<ApiEnvelope<any>>('/admin/blogs', data).then((r) => r.data.data),
  updateBlog: (id: number, data: any) => api.put<ApiEnvelope<any>>(`/admin/blogs/${id}`, data).then((r) => r.data.data),
  toggleBlogPublish: (id: number) => api.patch<ApiEnvelope<any>>(`/admin/blogs/${id}/publish`).then((r) => r.data.data),
  deleteBlog: (id: number) => api.delete(`/admin/blogs/${id}`).then((r) => r.data),
  listResources: () => api.get<ApiEnvelope<any[]>>('/admin/resources').then((r) => r.data.data),
  createResource: (data: any) => api.post<ApiEnvelope<any>>('/admin/resources', data).then((r) => r.data.data),
  updateResource: (id: number, data: any) => api.put<ApiEnvelope<any>>(`/admin/resources/${id}`, data).then((r) => r.data.data),
  deleteResource: (id: number) => api.delete(`/admin/resources/${id}`).then((r) => r.data),
  listContentBlocks: () => api.get<ApiEnvelope<any[]>>('/admin/content').then((r) => r.data.data),
  saveContentBlock: (sectionKey: string, data: { title: string; payloadJson: string; active: boolean }) =>
    api.put<ApiEnvelope<any>>(`/admin/content/${sectionKey}`, data).then((r) => r.data.data),
  listTestimonials: () => api.get<ApiEnvelope<Testimonial[]>>('/admin/testimonials').then((r) => r.data.data),
  createTestimonial: (data: any) => api.post<ApiEnvelope<Testimonial>>('/admin/testimonials', data).then((r) => r.data.data),
  updateTestimonial: (id: number, data: any) => api.put<ApiEnvelope<Testimonial>>(`/admin/testimonials/${id}`, data).then((r) => r.data.data),
  deleteTestimonial: (id: number) => api.delete(`/admin/testimonials/${id}`).then((r) => r.data),
  listGallery: () => api.get<ApiEnvelope<GalleryItem[]>>('/admin/gallery').then((r) => r.data.data),
  createGalleryItem: (data: any) => api.post<ApiEnvelope<GalleryItem>>('/admin/gallery', data).then((r) => r.data.data),
  updateGalleryItem: (id: number, data: any) => api.put<ApiEnvelope<GalleryItem>>(`/admin/gallery/${id}`, data).then((r) => r.data.data),
  deleteGalleryItem: (id: number) => api.delete(`/admin/gallery/${id}`).then((r) => r.data)
};
