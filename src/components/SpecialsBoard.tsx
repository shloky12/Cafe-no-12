import React from 'react';
import { motion } from 'motion/react';
import { DAILY_SPECIALS } from '../data/menuData';
import { Sparkles, Calendar, Clock, ShoppingBag } from 'lucide-react';
import { SpecialItem } from '../types';

interface SpecialsProps {
  onSelectItem?: (item: SpecialItem) => void;
  onOpenTakeaway: () => void;
}

export const SpecialsBoard: React.FC<SpecialsProps> = ({ onOpenTakeaway }) => {
  return (
    <section id="specials" className="py-16 px-4 bg-[#F8F6F0] text-[#1E2023]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#1E2023]/10 pb-6 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D99A29]">Shop</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1E2023] mt-1">Today's Counter Specials</h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#D99A29] animate-pulse" />
            <span className="text-xs uppercase font-bold tracking-widest text-[#1E2023]/70">Counter Open Daily</span>
          </div>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DAILY_SPECIALS.map((special, index) => (
            <motion.div
              key={special.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className={`rounded-2xl overflow-hidden shadow-sm border border-[#1E2023]/10 flex flex-col justify-between group ${
                index === 1 ? 'bg-[#1C1E21] text-white' : 'bg-white text-[#1E2023]'
              }`}
            >
              {/* Image & Badge Header */}
              <div className="relative h-52 overflow-hidden bg-[#EFEAD9]">
                <img
                  src={special.image}
                  alt={special.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-md bg-[#D99A29] text-[#1C1E21] text-[10px] font-bold uppercase tracking-widest shadow-md">
                    {special.badge || 'Daily Special'}
                  </span>
                </div>

                <div className="absolute bottom-3 right-3 bg-[#1C1E21] text-[#D99A29] font-bold px-3 py-1 rounded-md text-xs font-mono shadow-md border border-white/10">
                  {special.price}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className={`flex items-center gap-2 text-xs uppercase tracking-wider font-semibold ${
                    index === 1 ? 'text-[#D99A29]' : 'text-[#D99A29]'
                  }`}>
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{special.day}</span>
                    <span>•</span>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{special.category}</span>
                  </div>

                  <h3 className="text-xl font-bold font-serif group-hover:text-[#D99A29] transition-colors">
                    {special.title}
                  </h3>

                  <p className={`text-xs sm:text-sm leading-relaxed ${
                    index === 1 ? 'opacity-80' : 'opacity-70'
                  }`}>
                    {special.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-current/10 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">
                    Fresh Daily Batch
                  </span>
                  <button
                    onClick={onOpenTakeaway}
                    className="px-4 py-2 rounded-md bg-[#D99A29] hover:bg-[#c58b23] text-[#1C1E21] text-xs font-bold uppercase tracking-widest flex items-center gap-1.5 shadow-md transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Order</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
