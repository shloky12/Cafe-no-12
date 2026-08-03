import React from 'react';
import { motion } from 'motion/react';
import { Dog, Heart, Sparkles, Award } from 'lucide-react';

export const DogFriendlySection: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-[#EAECE8] border-y border-[#4A3728]/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#88967B] text-white text-[10px] font-bold uppercase tracking-widest">
            <Dog className="w-3.5 h-3.5" />
            <span>York’s Favorite Dog Haven</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif italic text-[#4A3728] leading-tight">
            Four Legs or Two — Everyone is Welcome
          </h2>

          <p className="text-base text-[#4A3728]/80 leading-relaxed font-light">
            Located just moments from York Racecourse and Knavesmire dog walks, <strong className="font-semibold text-[#4A3728]">Cafe at No 12</strong> is built around welcoming your furry best friends!
          </p>

          <div className="space-y-3">
            <div className="flex items-start gap-3.5 bg-white p-5 rounded-2xl border border-[#4A3728]/10 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-[#88967B] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-xs uppercase tracking-wider text-[#4A3728]">Complimentary Signature Pupcups</h3>
                <p className="text-xs text-[#4A3728]/70 font-light mt-0.5 leading-relaxed">
                  Every dog visitor receives a complimentary cup of whipped coconut cream topped with a peanut butter biscuit treat!
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 bg-white p-5 rounded-2xl border border-[#4A3728]/10 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-[#D47559] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-xs uppercase tracking-wider text-[#4A3728]">Indoor & Outdoor Seating</h3>
                <p className="text-xs text-[#4A3728]/70 font-light mt-0.5 leading-relaxed">
                  Fresh water bowls, organic peanut butter crunchies, and plenty of cozy room under our wooden tables.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Graphic / Photo Card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-sm border border-[#4A3728]/10">
            <img
              src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800"
              alt="Dog enjoying a pupcup at Cafe at No 12"
              referrerPolicy="no-referrer"
              className="w-full h-80 sm:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4A3728]/80 via-transparent to-transparent" />

            {/* Floating Dog Badge */}
            <div className="absolute bottom-4 left-4 right-4 bg-[#FDFBF7] p-4 rounded-2xl shadow-md border border-[#4A3728]/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#88967B] text-white flex items-center justify-center text-lg">
                  🐶
                </div>
                <div>
                  <span className="block font-bold text-xs uppercase tracking-wider text-[#4A3728]">"Dogs of No 12" Wall of Fame</span>
                  <span className="text-[10px] text-[#4A3728]/70 font-mono">Tag @cafeatno12 on Instagram!</span>
                </div>
              </div>
              <Heart className="w-5 h-5 text-[#D47559] fill-[#D47559]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
