import React, { useEffect, useState } from 'react';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';
import { publicApi } from './services/api';
import type { SiteSettings } from './types';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { InquiryModal } from './components/ui/InquiryModal';
import { VideoModal } from './components/ui/VideoModal';
import { GalleryLightbox } from './components/ui/GalleryLightbox';
import { HomePage } from './pages/public/HomePage';
import { ProgramDetailPage, ProgramsPage, NoticesPage, NoticeDetailPage } from './pages/public/PublicPages';
import { Services } from './components/pages/Services';
import { Classes } from './components/pages/Classes';
import { About } from './components/pages/About';
import { Gallery } from './components/pages/Gallery';
import { Contact } from './components/pages/Contact';
import { PracticeListPage, PracticeRunnerPage } from './pages/public/PracticePages';
import {
  AdminCrudPage,
  AdminMediaPage,
  AdminSettingsPage
} from './pages/admin/AdminPages';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { ProtectedAdminRoute } from './components/admin/ProtectedAdminRoute';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminMembersPage } from './pages/admin/AdminMembersPage';
import { AdminProgressPage } from './pages/admin/AdminProgressPage';
import { AdminInquiriesPage } from './pages/admin/AdminInquiriesPage';
import { AdminWeeklyTestsPage } from './pages/admin/AdminWeeklyTestsPage';
import { AdminWeeklyPapersPage } from './pages/admin/AdminWeeklyPapersPage';
import { AdminBlogsPage } from './pages/admin/AdminBlogsPage';
import { AdminResourcesPage } from './pages/admin/AdminResourcesPage';
import { AdminDynamicContentPage } from './pages/admin/AdminDynamicContentPage';
import { AdminTestimonialsPage } from './pages/admin/AdminTestimonialsPage';
import { AdminNoticesPage } from './pages/admin/AdminNoticesPage';
import { AdminGalleryPage } from './pages/admin/AdminGalleryPage';

const DEFAULT_SETTINGS: SiteSettings = {
  centerName: 'GurkhaYouth Training Center',
  tagline: 'Disciplined Pre-Recruitment Training for British Army & Singapore Police Force',
  phone: '+977-9856012345',
  email: 'info@gurkhayouth.com.np',
  address: 'Amarsingh Chowk, Pokhara-10, Kaski, Nepal',
  statTraineesCount: 1480,
  statTraineesLabel: 'Trainees Trained',
  statSelectionsCount: 342,
  statSelectionsLabel: 'Final Selections'
};

const PublicLayout: React.FC<{
  settings: SiteSettings;
  onOpenInquiry: () => void;
}> = ({ settings, onOpenInquiry }) => (
  <>
    <Header settings={settings} onOpenInquiry={onOpenInquiry} />
    <main className="overflow-x-hidden">
      <Outlet />
    </main>
    <Footer settings={settings} onOpenInquiry={onOpenInquiry} />
    {/* Floating WhatsApp Button on Right Side */}
    <a
      href={`https://wa.me/${(settings.phone || '9779856012345').replace(/[^0-9]/g, '')}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-xl flex items-center justify-center transition-transform duration-200 hover:scale-110 ring-4 ring-[#25D366]/25"
    >
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.76 14.1c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.28 2.3 1.42.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
      </svg>
    </a>
  </>
);

export const App: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    publicApi.getSettings().then(setSettings).catch(() => { });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout settings={settings} onOpenInquiry={() => setInquiryOpen(true)} />}>
          <Route path="/" element={<HomePage onOpenInquiry={() => setInquiryOpen(true)} onOpenVideo={setVideoUrl} onOpenLightbox={setLightbox} />} />
          <Route path="/services" element={<Services />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/programs/:slug" element={<ProgramDetailPage onOpenInquiry={() => setInquiryOpen(true)} />} />
          <Route path="/practice" element={<PracticeListPage />} />
          <Route path="/practice/:slug" element={<PracticeRunnerPage />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/notices/:slug" element={<NoticeDetailPage />} />
          <Route path="/notices" element={<NoticesPage />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route element={<ProtectedAdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverviewPage />} />
            <Route path="inquiries" element={<AdminInquiriesPage />} />
            <Route path="members" element={<AdminMembersPage />} />
            <Route path="progress" element={<AdminProgressPage />} />
            <Route path="weekly-papers" element={<AdminWeeklyPapersPage />} />
            <Route path="weekly-tests" element={<AdminWeeklyTestsPage />} />
            <Route path="blogs" element={<AdminBlogsPage />} />
            <Route path="resources" element={<AdminResourcesPage />} />
            <Route path="dynamic-content" element={<AdminDynamicContentPage />} />
            <Route path="hero-slides" element={<AdminCrudPage resource="hero-slides" title="Hero Carousel Slides" />} />
            <Route path="highlight-pillars" element={<AdminCrudPage resource="highlight-pillars" title="Highlight Pillars" />} />
            <Route path="programs" element={<AdminCrudPage resource="programs" title="Training Programs" />} />
            <Route path="testimonials" element={<AdminTestimonialsPage />} />
            <Route path="gallery" element={<AdminGalleryPage />} />
            <Route path="notices" element={<AdminNoticesPage />} />
            <Route path="media" element={<AdminMediaPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>
        </Route>
      </Routes>

      <InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
      <VideoModal url={videoUrl} onClose={() => setVideoUrl(null)} />
      <GalleryLightbox item={lightbox} onClose={() => setLightbox(null)} />
    </BrowserRouter>
  );
};

export default App;
