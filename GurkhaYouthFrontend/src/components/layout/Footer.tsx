import React from 'react';
import { Link } from 'react-router-dom';
import type { SiteSettings } from '../../types';

interface FooterProps {
  settings: SiteSettings;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings }) => {
  return (
    <footer className="relative overflow-hidden bg-brand-dark text-slate-300">
      {/* Full-cover transparent footer background image */}
      <img
        src="/images/footee.jpeg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-25 pointer-events-none"
      />
      <div className="absolute inset-0 bg-brand-dark/65 pointer-events-none" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Col 1: About */}
        <div className="lg:col-span-3 space-y-5">
          <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider">ABOUT</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            {settings.recruitmentDisclaimer || 'GurkhaYouth is an independent pre-recruitment training center. Official British Army & SPF recruitment is strictly free, fair, and transparent.'}
          </p>
          <div className="flex items-center gap-3 text-xs font-bold pt-1">
            {settings.facebookUrl && <a href={settings.facebookUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-crimson text-white flex items-center justify-center transition">f</a>}
            {settings.instagramUrl && <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-crimson text-white flex items-center justify-center transition">ig</a>}
            {settings.youtubeUrl && <a href={settings.youtubeUrl} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-brand-crimson text-white flex items-center justify-center transition">yt</a>}
          </div>
        </div>

        {/* Col 2: Links (2-column list matching Wilcon screenshot) */}
        <div className="lg:col-span-4">
          <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider mb-6">LINKS</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-3.5 text-sm">
            <Link to="/programs" className="hover:text-brand-accent transition">› Programs</Link>
            <Link to="/contact" className="hover:text-brand-accent transition">› Contact</Link>
            <Link to="/about" className="hover:text-brand-accent transition">› About Us</Link>
            <Link to="/practice" className="hover:text-brand-accent transition">› Weekly Practice</Link>
            <Link to="/gallery" className="hover:text-brand-accent transition">› Gallery</Link>
            <Link to="/notices" className="hover:text-brand-accent transition">› Notices</Link>
            <Link to="/admin/login" className="hover:text-brand-accent transition">› Admin Portal</Link>
          </div>
        </div>

        {/* Col 3: Services */}
        <div className="lg:col-span-2">
          <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider mb-6">SERVICES</h3>
          <ul className="space-y-3.5 text-sm">
            <li><Link to="/programs" className="hover:text-brand-accent transition">› British Army Prep</Link></li>
            <li><Link to="/programs" className="hover:text-brand-accent transition">› Singapore Police</Link></li>
            <li><Link to="/programs" className="hover:text-brand-accent transition">› Physical Drills</Link></li>
            <li><Link to="/practice" className="hover:text-brand-accent transition">› Mock Tests</Link></li>
          </ul>
        </div>

        {/* Col 4: Have a Question? */}
        <div className="lg:col-span-3 space-y-4">
          <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider mb-6">HAVE A QUESTIONS?</h3>
          <p className="text-sm text-slate-300 flex items-start gap-3 leading-relaxed">
            <span className="text-slate-400">📍</span>
            <span>{settings.address}</span>
          </p>
          <p className="text-sm text-slate-300 flex items-center gap-3">
            <span className="text-slate-400">📞</span>
            <a href={`tel:${settings.hotlinePhone || settings.phone}`} className="hover:text-white">{settings.hotlinePhone || settings.phone}</a>
          </p>
          <p className="text-sm text-slate-300 flex items-center gap-3">
            <span className="text-slate-400">✉</span>
            <a href={`mailto:${settings.email}`} className="hover:text-white">{settings.email}</a>
          </p>
        </div>
      </div>

      {/* Signature Wilcon Diagonal Slanted Orange Copyright Ribbon (50/50 Red & Dark Green Split) */}
      <div className="relative z-10 bg-black/30 overflow-hidden">
        <div
          className="bg-brand-crimson text-white py-5 pl-6 pr-16 sm:pl-16 lg:pl-24 w-full md:w-1/2"
          style={{ clipPath: 'polygon(0 0, 92% 0, 100% 100%, 0 100%)' }}
        >
          <p className="text-sm">
            Copyright © {new Date().getFullYear()} All rights reserved | <strong>{settings.centerName || 'GurkhaYouth Training Center'}</strong>
          </p>
        </div>
      </div>
    </footer>
  );
};
