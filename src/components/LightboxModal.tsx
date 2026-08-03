import React from 'react';
import { GalleryItem } from '../types';

interface LightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn cursor-pointer"
      onClick={onClose}
    >
      <div
        className="relative max-w-3xl w-full bg-[#38291E] rounded-3xl overflow-hidden shadow-2xl border border-white/10 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
        >
          ✕
        </button>

        <div className="relative max-h-[75vh] flex items-center justify-center bg-black">
          <img
            src={item.image}
            alt={item.title}
            referrerPolicy="no-referrer"
            className="max-h-[75vh] w-full object-contain"
          />
        </div>

        <div className="p-6 space-y-2">
          <span className="text-[10px] font-bold text-[#D47559] uppercase tracking-widest">
            {item.category}
          </span>
          <h3 className="text-2xl font-serif italic text-white">
            {item.title}
          </h3>
          <p className="text-xs text-white/80 font-light">
            {item.caption}
          </p>
        </div>
      </div>
    </div>
  );
};
