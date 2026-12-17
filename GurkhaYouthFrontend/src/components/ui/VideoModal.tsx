import React from 'react';

interface VideoModalProps {
  url: string | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ url, onClose }) => {
  if (!url) return null;
  const autoplayUrl = url.includes('?') ? `${url}&autoplay=1` : `${url}?autoplay=1`;

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="animate-modal-in relative max-w-3xl w-full bg-black rounded overflow-hidden shadow-2xl">
        <button type="button" onClick={onClose} className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/70 text-white hover:bg-brand-crimson flex items-center justify-center text-xl">
          &times;
        </button>
        <div className="aspect-video w-full">
          <iframe src={autoplayUrl} className="w-full h-full border-0" allow="autoplay; encrypted-media" allowFullScreen title="Training Video" />
        </div>
      </div>
    </div>
  );
};
