import React from 'react';

interface GalleryLightboxProps {
  item: { src: string; caption: string } | null;
  onClose: () => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({ item, onClose }) => {
  if (!item) return null;
  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
      <button type="button" onClick={onClose} className="absolute top-4 right-6 text-white text-4xl font-light hover:text-brand-accent">
        &times;
      </button>
      <div onClick={(e) => e.stopPropagation()} className="animate-modal-in max-w-4xl w-full text-center">
        <img src={item.src} alt={item.caption} className="max-h-[80vh] mx-auto rounded shadow-2xl object-contain" />
        <p className="text-white/90 text-sm mt-3">{item.caption}</p>
      </div>
    </div>
  );
};
