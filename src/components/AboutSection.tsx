import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Dog, Utensils, Heart, Sparkles, MapPin } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-24 px-4 bg-[#F8F6F0] text-[#1E2023]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side Visual Grid */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-t-[100px] rounded-b-2xl overflow-hidden shadow-md border border-[#1E2023]/10 h-64 bg-[#EFEAD9]">
                <img
                  src="/src/assets/images/cafe_interior_cozy_1785772193409.jpg"
                  alt="Cafe at No 12 Interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="bg-[#1C1E21] text-white p-6 rounded-2xl shadow-md space-y-2 border border-[#D99A29]/30">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#D99A29] text-[#1C1E21] flex items-center justify-center font-bold">
                    <Dog className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-xs uppercase tracking-widest text-[#D99A29]">Dog Friendly Spot</span>
                </div>
                <p className="text-xs text-white/80 leading-relaxed font-light">
                  Your four-legged companions are always welcome indoors and out. Free whipped pupcups with every visit!
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="bg-[#EFEAD9] text-[#1E2023] p-6 rounded-2xl shadow-sm space-y-2 border border-[#1E2023]/10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#1C1E21] text-[#D99A29] flex items-center justify-center">
                    <Coffee className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-xs uppercase tracking-widest text-[#1E2023]">Specialty Roasted</span>
                </div>
                <p className="text-xs text-[#1E2023]/80 leading-relaxed font-light">
                  Ethically sourced single-origin coffee bringing out sweet caramel, berries & cacao tasting notes.
                </p>
              </div>
              <div className="rounded-t-2xl rounded-b-[100px] overflow-hidden shadow-md border border-[#1E2023]/10 h-64 bg-[#EFEAD9]">
                <img
                  src="/src/assets/images/homemade_cakes_display_1785772292203.jpg"
                  alt="Homemade Cakes at Cafe No 12"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

          {/* Floating Badge */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-6 bg-[#D99A29] text-[#1C1E21] px-6 py-3.5 rounded-xl shadow-lg border border-black/10 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#1C1E21] shrink-0" />
            <div>
              <span className="block font-bold text-xs uppercase tracking-wider">12 Tadcaster Rd, York</span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#1C1E21]/80">Dringhouses Favorite</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side Story Copy */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div>
            <span className="text-xs font-bold text-[#D99A29] uppercase tracking-[0.25em] block mb-2">About Us</span>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#1E2023] leading-tight">
              Organic & Fresh Coffee Provider Center
            </h2>
          </div>

          <p className="text-base text-[#1E2023]/80 leading-relaxed font-light">
            Welcome to <strong className="font-semibold text-[#1E2023]">Cafe at No 12 Ltd</strong>, nestled in the heart of Dringhouses, York. We created No 12 to be the kind of neighborhood spot where everyone feels instantly at home — whether you’re meeting friends for a sourdough brunch, grabbing a flat white on your morning dog walk, or enjoying a fresh slice of homemade cake.
          </p>

          {/* Feature Bullets matching user image style */}
          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#EFEAD9] border border-[#1E2023]/10 flex items-center justify-center shrink-0 mt-0.5">
                <Coffee className="w-5 h-5 text-[#D99A29]" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-[#1E2023]">Original Taste</h4>
                <p className="text-xs text-[#1E2023]/70 font-light leading-relaxed">
                  Carefully roasted single-origin espresso with dark chocolate and berry undertones.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#EFEAD9] border border-[#1E2023]/10 flex items-center justify-center shrink-0 mt-0.5">
                <Utensils className="w-5 h-5 text-[#D99A29]" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-[#1E2023]">Premium Sourdough Brunch</h4>
                <p className="text-xs text-[#1E2023]/70 font-light leading-relaxed">
                  Smashed avocado toast, free-range poached eggs & locally sourced Yorkshire bacon.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-[#EFEAD9] border border-[#1E2023]/10 flex items-center justify-center shrink-0 mt-0.5">
                <Heart className="w-5 h-5 text-[#D99A29]" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-[#1E2023]">100% Organic & Local</h4>
                <p className="text-xs text-[#1E2023]/70 font-light leading-relaxed">
                  Partnered with local Yorkshire farms for organic eggs, artisanal breads, and dairy.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
