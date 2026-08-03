import React from 'react';
import { motion } from 'motion/react';
import { Dog, ShoppingBag, Sparkles } from 'lucide-react';

export const WalkInBanner: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-[#D99A29] text-[#1C1E21] py-2 px-4 text-xs font-medium relative overflow-hidden border-b border-black/10 shadow-sm"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 mx-auto sm:mx-0 text-center sm:text-left">
          <span className="bg-[#1C1E21]/15 p-1 rounded-full text-[#1C1E21] shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <p className="tracking-wider uppercase font-bold text-[11px] sm:text-xs text-[#1C1E21]">
            <span className="font-serif italic capitalize text-sm mr-1">No booking needed —</span> just walk in! Open daily 08:30 - 16:00
          </p>
        </div>

        <div className="flex items-center gap-3 text-[10px] uppercase font-bold tracking-wider text-[#1C1E21] mx-auto sm:mx-0 shrink-0">
          <span className="flex items-center gap-1 bg-[#1C1E21] text-[#D99A29] px-2.5 py-0.5 rounded-full shadow-sm">
            <Dog className="w-3 h-3 text-[#D99A29]" />
            Dog Friendly
          </span>
          <span className="flex items-center gap-1 bg-[#1C1E21] text-white px-2.5 py-0.5 rounded-full shadow-sm">
            <ShoppingBag className="w-3 h-3 text-[#D99A29]" />
            Takeaway Ready
          </span>
        </div>
      </div>
    </motion.div>
  );
};
