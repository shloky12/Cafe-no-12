import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data/testimonialsData';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-16 sm:py-24 px-4 bg-[#4A3728] text-[#FDFBF7] relative overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 text-[#FDFBF7] text-[10px] font-bold uppercase tracking-widest border border-white/10">
          <Quote className="w-3.5 h-3.5 text-[#D47559]" />
          <span>York Regulars & Visitors</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-serif italic text-[#FDFBF7]">
          What Our Community Says
        </h2>

        {/* Active Testimonial Card */}
        <div className="relative min-h-[220px] flex items-center justify-center">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="bg-white/5 backdrop-blur-sm p-8 sm:p-12 rounded-3xl border border-white/10 shadow-sm space-y-6 w-full max-w-2xl mx-auto"
          >
            {/* Star Rating */}
            <div className="flex items-center justify-center gap-1 text-[#D47559]">
              {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#D47559] stroke-[#D47559]" />
              ))}
            </div>

            {/* Comment */}
            <p className="text-base sm:text-xl font-serif italic text-[#FDFBF7] leading-relaxed">
              "{TESTIMONIALS[currentIndex].comment}"
            </p>

            {/* Author */}
            <div className="pt-2">
              <span className="block font-bold text-xs uppercase tracking-widest text-[#FDFBF7]">
                {TESTIMONIALS[currentIndex].author}
              </span>
              <span className="text-[10px] text-white/60 uppercase tracking-wider font-mono">
                {TESTIMONIALS[currentIndex].role} • via {TESTIMONIALS[currentIndex].source} ({TESTIMONIALS[currentIndex].date})
              </span>
            </div>
          </motion.div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 pt-2">
          <button
            onClick={prevTestimonial}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer border border-white/10"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  currentIndex === idx ? 'w-6 bg-[#D47559]' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer border border-white/10"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
