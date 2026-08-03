import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GALLERY_ITEMS } from '../data/galleryData';
import { GalleryItem } from '../types';
import { Camera, ZoomIn } from 'lucide-react';

interface GalleryProps {
  onOpenLightbox: (item: GalleryItem) => void;
}

export const GallerySection: React.FC<GalleryProps> = ({ onOpenLightbox }) => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'Interior', 'Food', 'Coffee', 'Dogs of No 12'];

  const filteredItems = activeTab === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeTab);

  return (
    <section id="gallery" className="py-16 sm:py-24 px-4 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#4A3728]/10 pb-6 gap-4">
          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-[#4A3728]/50">Atmosphere & Bakes</h2>
            <p className="text-3xl sm:text-4xl font-serif italic text-[#4A3728] mt-1">Life at Cafe at No 12</p>
          </div>
          <p className="text-xs max-w-sm text-[#4A3728]/70 font-light">
            A glance inside our cozy plant-filled cafe, fresh sourdough plates, and four-legged regulars.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                activeTab === cat
                  ? 'bg-[#4A3728] text-white shadow-sm'
                  : 'bg-white hover:bg-[#F5F2ED] text-[#4A3728]/70 border border-[#4A3728]/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => onOpenLightbox(item)}
              className="relative rounded-3xl overflow-hidden shadow-sm border border-[#4A3728]/10 group cursor-pointer bg-[#4A3728]"
            >
              <div className="relative h-72 sm:h-80 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

                {/* Category Pill */}
                <div className="absolute top-3 left-3 bg-[#FDFBF7] text-[#4A3728] text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                  {item.category}
                </div>

                {/* Hover Zoom Icon */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>

                {/* Caption Bottom */}
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <h3 className="font-serif italic font-bold text-lg leading-snug text-[#FDFBF7]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/80 line-clamp-2 font-light">
                    {item.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
