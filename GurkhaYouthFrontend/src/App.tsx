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
import { ProgramDetailPage, ProgramsPage, NoticeDetailPage } from './pages/public/PublicPages';
import { Services } from './components/pages/Services';
import { Classes } from './components/pages/Classes';
import { About } from './components/pages/About';
import { Gallery } from './components/pages/Gallery';
import { Notices } from './components/pages/Notices';
import { Contact } from './components/pages/Contact';
import { PracticeListPage, PracticeRunnerPage } from './pages/public/PracticePages';
import {
  AdminCrudPage,
  AdminDashboardPage,
  AdminInquiriesPage,
  AdminLayout,
  AdminLoginPage,
  AdminMediaPage,
  AdminSettingsPage
} from './pages/admin/AdminPages';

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
  </>
);

export const App: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    publicApi.getSettings().then(setSettings).catch(() => {});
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
          <Route path="/notices" element={<Notices />} />
          <Route path="/notices/:slug" element={<NoticeDetailPage />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="hero-slides" element={<AdminCrudPage resource="hero-slides" title="Hero Carousel Slides" />} />
          <Route path="highlight-pillars" element={<AdminCrudPage resource="highlight-pillars" title="Highlight Pillars" />} />
          <Route path="programs" element={<AdminCrudPage resource="programs" title="Training Programs" />} />
          <Route path="testimonials" element={<AdminCrudPage resource="testimonials" title="Candidate Testimonials" />} />
          <Route path="notices" element={<AdminCrudPage resource="notices" title="Notices & Guides" />} />
          <Route path="inquiries" element={<AdminInquiriesPage />} />
          <Route path="media" element={<AdminMediaPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
      </Routes>

      <InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
      <VideoModal url={videoUrl} onClose={() => setVideoUrl(null)} />
      <GalleryLightbox item={lightbox} onClose={() => setLightbox(null)} />
    </BrowserRouter>
  );
};

export default App;
