import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Dog, MapPin, Sparkles, Utensils, Coffee, Star } from 'lucide-react';

interface HeroProps {
  onViewMenu: () => void;
  onFindUs: () => void;
  onOpenTakeaway: () => void;
}

const HERO_IMAGES = [
  {
    url: '/src/assets/images/hero_cafe_pour_1785772086674.jpg',
    title: 'Coffee is the best thing to douse the sunrise with.',
    subtitle: 'Boost your productivity and build your mood with freshly roasted specialty coffee, sourdough brunch & homemade bakes in Dringhouses, York.',
  },
  {
    url: '/src/assets/images/avocado_toast_sourdough_1785772274517.jpg',
    title: 'Sourdough Breakfasts & Artisanal Brunch.',
    subtitle: 'Smashed avocado, free-range poached eggs, full English breakfasts & sourdough toasties.',
  },
  {
    url: '/src/assets/images/homemade_cakes_display_1785772292203.jpg',
    title: 'Homemade Bakes & Daily Counter Salad Boxes.',
    subtitle: 'Victoria sponge, salted caramel brownies, lemon drizzle & fresh daily counter salads.',
  },
];

export const Hero: React.FC<HeroProps> = ({ onViewMenu, onFindUs, onOpenTakeaway }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[90vh] sm:min-h-screen bg-[#1C1E21] text-white pt-28 pb-16 px-4 sm:px-6 overflow-hidden flex items-center">
      {/* Background Subtle Line Art Patterns */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[radial-gradient(#D99A29_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column - Hero Headline & CTAs */}
        <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
          {/* Eyebrow Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#D99A29] text-xs font-bold uppercase tracking-widest"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D99A29]" />
            <span>Independent Specialty Cafe • Dringhouses, York</span>
          </motion.div>

          {/* Dynamic Headline & Subtitle */}
          <div className="min-h-[160px] sm:min-h-[180px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-4xl sm:text-6xl lg:text-6xl font-serif text-white tracking-tight leading-[1.08]">
                  {HERO_IMAGES[currentSlide].title}
                </h1>
                <p className="mt-4 text-sm sm:text-base text-white/75 font-light max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  {HERO_IMAGES[currentSlide].subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2"
          >
            <button
              onClick={onViewMenu}
              className="px-7 py-3.5 bg-[#D99A29] hover:bg-[#c58b23] text-[#1C1E21] rounded-md text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-105 cursor-pointer"
            >
              <span>Get Order Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenTakeaway}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-md text-xs sm:text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Utensils className="w-4 h-4 text-[#D99A29]" />
              <span>Takeaway Order</span>
            </button>

            <button
              onClick={onFindUs}
              className="px-5 py-3.5 text-white/80 hover:text-white text-xs sm:text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#D99A29]" />
              <span>12 Tadcaster Rd</span>
            </button>
          </motion.div>

          {/* Slide Indicator Dots */}
          <div className="flex items-center justify-center lg:justify-start gap-2 pt-2">
            {HERO_IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  currentSlide === idx ? 'w-8 bg-[#D99A29]' : 'w-2 bg-white/30'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Quick Stats Line */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left text-xs text-white/80">
            <div>
              <span className="block font-bold text-white text-sm">100% Dog</span>
              <span className="text-[11px] text-white/60 font-light">Free pupcups</span>
            </div>
            <div>
              <span className="block font-bold text-white text-sm">Walk-In</span>
              <span className="text-[11px] text-white/60 font-light">No booking needed</span>
            </div>
            <div>
              <span className="block font-bold text-white text-sm">Fresh Daily</span>
              <span className="text-[11px] text-white/60 font-light">Handmade bakes</span>
            </div>
          </div>
        </div>

        {/* Right Column - Vault Arch Framed Image (Theme Signature) */}
        <div className="lg:col-span-5 flex justify-center relative">
          <div className="relative w-full max-w-md aspect-[4/5] p-3">
            {/* Outer Decorative Arch Frame with Golden Accent Line */}
            <div className="absolute inset-0 border-2 border-[#D99A29]/60 rounded-t-[180px] rounded-b-3xl -rotate-2 transform transition-transform duration-700 hover:rotate-0" />
            
            {/* Inner Arched Image Container */}
            <div className="relative w-full h-full rounded-t-[180px] rounded-b-3xl overflow-hidden shadow-2xl border border-white/10 bg-[#222427]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide}
                  src={HERO_IMAGES[currentSlide].url}
                  alt={HERO_IMAGES[currentSlide].title}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Gradient Shade at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1E21] via-transparent to-transparent opacity-80" />

              {/* Floating Badge overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#1C1E21]/90 backdrop-blur-md border border-white/15 flex items-center justify-between text-white shadow-xl">
                <div>
                  <div className="flex items-center gap-1 text-[#D99A29]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#D99A29]" />
                    ))}
                  </div>
                  <span className="text-xs font-serif font-bold text-white block mt-1">Specialty Espresso Blend</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-widest text-[#D99A29] font-bold block">York Favorite</span>
                  <span className="text-xs font-mono font-bold text-white">£3.20</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

