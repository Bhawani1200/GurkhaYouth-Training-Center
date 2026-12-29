import React, { useEffect, useState } from 'react';
import { publicApi } from '../../services/api';
import { useParallax, useScrollReveal } from '../../hooks/useAnimations';
import type { PublicHomeData } from '../../types';
import { HeroBanner } from '../../components/home/HeroBanner';
import { HighlightStrip } from '../../components/home/HighlightStrip';
import { AboutSection } from '../../components/home/AboutSection';
import { TeamSection } from '../../components/home/TeamSection';
import { StatsSection } from '../../components/home/StatsSection';
import { DailyRoutineSection } from '../../components/home/DailyRoutineSection';
import {
  CtaStrip,
  GalleryGrid,
  ProgramsSection,
  TestimonialsSlider
} from '../../components/home/HomeSections';
import { RecruitmentHubSection } from './PublicPages';

interface HomePageProps {
  onOpenInquiry: () => void;
  onOpenVideo: (url: string) => void;
  onOpenLightbox: (item: { src: string; caption: string }) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenInquiry, onOpenVideo, onOpenLightbox }) => {
  const [data, setData] = useState<PublicHomeData | null>(null);

  useEffect(() => {
    publicApi.getHome().then(setData).catch(() => {});
  }, []);

  useScrollReveal([data]);
  useParallax();

  if (!data) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-brand-dark text-white text-sm font-semibold">
        Loading GurkhaYouth...
      </div>
    );
  }

  return (
    <>
      <HeroBanner slides={data.heroSlides || []} settings={data.settings} />
      <HighlightStrip highlights={data.highlights || []} />
      <AboutSection settings={data.settings} onOpenVideo={onOpenVideo} />
      <CtaStrip settings={data.settings} onOpenInquiry={onOpenInquiry} />
      <ProgramsSection programs={data.programs || []} />
      <StatsSection settings={data.settings} onOpenVideo={onOpenVideo} />
      <TeamSection />
      <GalleryGrid items={data.galleryHighlights || []} onSelect={onOpenLightbox} />
      <DailyRoutineSection />
      <RecruitmentHubSection notices={data.notices || []} />
      <TestimonialsSlider
        testimonials={data.testimonials || []}
        backgroundImageUrl={data.settings.testimonialsBgUrl || '/images/footee.jpeg'}
      />
    </>
  );
};
