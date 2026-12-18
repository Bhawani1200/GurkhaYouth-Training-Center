import React from 'react';
import type { SiteSettings } from '../../types';

interface SocialLinksProps {
  settings: SiteSettings;
  size?: 'sm' | 'md';
}

export const SocialLinks: React.FC<SocialLinksProps> = ({ settings, size = 'sm' }) => {
  const sizeCls = size === 'md' ? 'w-11 h-11' : 'w-9 h-9';
  const iconCls = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';

  const links = [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=100086789394536&mibextid=LQQJ4d',
      colorCls: 'bg-[#1877F2] hover:bg-[#166FE5] text-white',
      icon: (
        <svg className={iconCls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2V11H7.5v3h2.8v8h3.2z" />
        </svg>
      )
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/gurkha_youths?fbclid=IwY2xjawWSPz1leHRuA2FlbQIxMABwZG9mBWJyaWQRMVZnQktuejJINWxpT2FkMTNzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfj-y80oC_AKn8TBB-_8mLLpjxtKbhwEUCEVpuFQgxWP1t289FxuNzmm3stug_aem_bcxwHi86MxjO4Lpb37-oPw',
      colorCls: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] hover:opacity-90 text-white',
      icon: (
        <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      )
    },
    {
      name: 'TikTok',
      href: settings.tiktokUrl || 'https://tiktok.com/@gurkhayouthnepal',
      colorCls: 'bg-black hover:bg-neutral-900 text-white border border-white/25',
      icon: (
        <svg className={iconCls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
        </svg>
      )
    },
    {
      name: 'YouTube',
      href: settings.youtubeUrl || 'https://youtube.com/@gurkhayouthnepal',
      colorCls: 'bg-[#FF0000] hover:bg-[#DC0000] text-white',
      icon: (
        <svg className={iconCls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3.01 3.01 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13c1.88.57 9.38.57 9.38.57s7.5 0 9.38-.57a3.01 3.01 0 0 0 2.12-2.13A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      )
    }
  ];

  return (
    <div className="flex items-center gap-2.5">
      {links.map((item) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noreferrer"
          title={item.name}
          aria-label={item.name}
          className={`${sizeCls} ${item.colorCls} rounded-full flex items-center justify-center shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
};
