import React from 'react';
import { Link } from 'react-router-dom';
import type { SiteSettings } from '../../types';

interface FooterProps {
  settings: SiteSettings;
  onOpenInquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onOpenInquiry }) => {
  return (
    <footer className="bg-brand-dark text-slate-300 border-t-4 border-brand-crimson">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider">About GurkhaYouth</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Preparing disciplined, fit, and academically confident Nepali youth (aged 18–21) for British Army &amp; Singapore Police Force selection.
          </p>
          <div className="flex items-center gap-2.5 text-xs font-bold">
            {settings.facebookUrl && <a href={settings.facebookUrl} target="_blank" rel="noreferrer" className="w-9 h-9 rounded bg-white/10 hover:bg-brand-crimson text-white flex items-center justify-center transition">FB</a>}
            {settings.instagramUrl && <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="w-9 h-9 rounded bg-white/10 hover:bg-brand-crimson text-white flex items-center justify-center transition">IG</a>}
            {settings.youtubeUrl && <a href={settings.youtubeUrl} target="_blank" rel="noreferrer" className="w-9 h-9 rounded bg-white/10 hover:bg-brand-crimson text-white flex items-center justify-center transition">YT</a>}
          </div>
          <div className="p-3.5 rounded bg-white/5 border border-white/10 text-xs text-slate-300 leading-relaxed">
            <strong className="text-brand-accent block mb-1">Official Recruitment Disclaimer:</strong>
            {settings.recruitmentDisclaimer || 'GurkhaYouth is an independent private training center. Official British Army / SPF recruitment is strictly free, fair, and transparent.'}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider mb-5">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-brand-accent transition">› Home</Link></li>
            <li><Link to="/about" className="hover:text-brand-accent transition">› About Us</Link></li>
            <li><Link to="/programs" className="hover:text-brand-accent transition">› Programs</Link></li>
            <li><Link to="/practice" className="hover:text-brand-accent transition">› Weekly Practice</Link></li>
            <li><Link to="/gallery" className="hover:text-brand-accent transition">› Gallery</Link></li>
            <li><Link to="/notices" className="hover:text-brand-accent transition">› Notices</Link></li>
            <li><Link to="/contact" className="hover:text-brand-accent transition">› Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider mb-5">Training Tracks</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/programs" className="hover:text-brand-accent transition">› British Army Prep</Link></li>
            <li><Link to="/programs" className="hover:text-brand-accent transition">› Singapore Police Prep</Link></li>
            <li><Link to="/programs" className="hover:text-brand-accent transition">› Physical Conditioning</Link></li>
            <li><Link to="/practice" className="hover:text-brand-accent transition">› Weekly Mock Tests</Link></li>
          </ul>
        </div>

        <div className="space-y-3.5">
          <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider mb-5">Have a Question?</h3>
          <p className="text-sm text-slate-300 flex items-start gap-2.5"><span className="text-brand-accent">📍</span><span>{settings.address}</span></p>
          <p className="text-sm text-slate-300 flex items-center gap-2.5"><span className="text-brand-accent">📞</span><a href={`tel:${settings.hotlinePhone || settings.phone}`} className="hover:text-white">{settings.hotlinePhone || settings.phone}</a></p>
          <p className="text-sm text-slate-300 flex items-center gap-2.5"><span className="text-brand-accent">✉</span><a href={`mailto:${settings.email}`} className="hover:text-white">{settings.email}</a></p>
          <button
            type="button"
            onClick={onOpenInquiry}
            className="mt-3 inline-flex items-center px-5 py-2.5 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white text-sm font-bold uppercase tracking-wider transition"
          >
            Inquire Now →
          </button>
        </div>
      </div>

      <div className="bg-black/30 border-t border-white/10 py-5 text-center text-sm text-slate-400">
        Copyright © {new Date().getFullYear()} <strong>{settings.centerName || 'GurkhaYouth Training Center'}</strong>. All rights reserved.
      </div>
    </footer>
  );
};
