import React from 'react';
import { Link } from 'react-router-dom';
import type { SiteSettings } from '../../types';
import { SocialLinks } from '../ui/SocialLinks';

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

      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left 75%: Texts, Links, Services, Contact + Copyright Ribbon */}
        <div className="lg:col-span-9 flex flex-col justify-between">
          <div className="px-6 sm:px-10 lg:px-16 py-16 sm:py-20 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-12 gap-8">
            {/* Col 1: About */}
            <div className="xl:col-span-4 space-y-5">
              <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider">ABOUT</h3>
              <p className="text-sm text-slate-300/90 leading-relaxed">
                {settings.recruitmentDisclaimer || 'GurkhaYouth is an independent pre-recruitment training center. Official British Army & SPF recruitment is strictly free, fair, and transparent.'}
              </p>
              <div className="pt-1">
                <SocialLinks settings={settings} size="md" />
              </div>
            </div>

            {/* Col 2: Links */}
            <div className="xl:col-span-3">
              <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider mb-5">LINKS</h3>
              <div className="grid grid-cols-2 sm:grid-cols-1 gap-y-3 text-sm">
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
            <div className="xl:col-span-2">
              <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider mb-5">SERVICES</h3>
              <ul className="space-y-3 text-sm">
                <li><Link to="/programs" className="hover:text-brand-accent transition">› British Army</Link></li>
                <li><Link to="/programs" className="hover:text-brand-accent transition">› Singapore Police</Link></li>
                <li><Link to="/programs" className="hover:text-brand-accent transition">› Nepal Army</Link></li>
                <li><Link to="/practice" className="hover:text-brand-accent transition">› Mock Tests</Link></li>
              </ul>
            </div>

            {/* Col 4: Have a Question? */}
            <div className="xl:col-span-3 space-y-4">
              <h3 className="font-heading text-white font-extrabold text-base uppercase tracking-wider mb-5">HAVE A QUESTION?</h3>
              <p className="text-sm text-slate-300 flex items-start gap-2.5 leading-relaxed">
                <span className="text-slate-400">📍</span>
                <span>{settings.address}</span>
              </p>
              <p className="text-sm text-slate-300 flex items-center gap-2.5">
                <span className="text-slate-400">📞</span>
                <a href={`tel:${settings.hotlinePhone || settings.phone}`} className="hover:text-white">{settings.hotlinePhone || settings.phone}</a>
              </p>
              <p className="text-sm text-slate-300 flex items-center gap-2.5">
                <span className="text-slate-400">✉</span>
                <a href={`mailto:${settings.email}`} className="hover:text-white break-all">{settings.email}</a>
              </p>
            </div>
          </div>

          {/* Signature Wilcon Diagonal Slanted Orange Copyright Ribbon */}
          <div className="bg-black/30 overflow-hidden">
            <div
              className="bg-brand-crimson text-white py-5 pl-6 pr-16 sm:pl-10 lg:pl-16 w-full md:w-3/4"
              style={{ clipPath: 'polygon(0 0, 92% 0, 100% 100%, 0 100%)' }}
            >
              <p className="text-sm">
                Copyright © {new Date().getFullYear()} All rights reserved | <strong>{settings.centerName || 'GurkhaYouth Training Center'}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Right 25%: Full-Height Edge-to-Edge Location Map */}
        <div className="lg:col-span-3 relative min-h-[280px] lg:min-h-full bg-slate-800">
          <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 rounded-sm bg-brand-dark/90 text-white text-xs font-extrabold uppercase tracking-wider shadow-md border border-white/15">
            📍 Our Location
          </div>
          <iframe
            title="GurkhaYouth Training Center Location"
            src={`https://www.google.com/maps?q=${encodeURIComponent(settings.address || 'Amarsingh Chowk, Pokhara, Nepal')}&output=embed`}
            className="w-full h-full min-h-[280px] border-0 block"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </footer>
  );
};
