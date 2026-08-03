import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { Logo } from './Logo';

interface IntroProps {
  onComplete: () => void;
}

export const IntroAnimation: React.FC<IntroProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'steam' | 'logo' | 'photo' | 'done'>('steam');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('logo'), 800);
    const t2 = setTimeout(() => setPhase('photo'), 1800);
    const t3 = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 3000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        key="intro-container"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1C1E21] text-white overflow-hidden select-none"
      >
        {/* Parallax Coffee Shop Background with Golden Light sweep */}
        <motion.div
          className="absolute inset-0 z-0 bg-cover bg-center opacity-20 filter blur-[2px]"
          style={{ backgroundImage: `url('/src/assets/images/cafe_interior_cozy_1785772193409.jpg')` }}
          initial={{ scale: 1.15 }}
          animate={{ scale: phase === 'photo' ? 1.02 : 1.15 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />

        {/* Warm Golden Light Sweep Effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-[#D99A29]/20 to-amber-200/20"
          initial={{ x: '-100%', opacity: 0 }}
          animate={{ x: '100%', opacity: [0, 0.6, 0] }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        />

        {/* Central Animated Graphic */}
        <div className="relative z-10 flex flex-col items-center text-center px-4">
          {/* Steam Rising Micro Animation */}
          <div className="relative mb-6">
            <motion.div
              className="absolute -top-8 left-1/2 -translate-x-1/2 flex space-x-1.5 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase === 'steam' || phase === 'logo' ? 1 : 0 }}
            >
              {[0, 0.2, 0.4].map((delay, idx) => (
                <motion.span
                  key={idx}
                  className="w-1.5 h-6 bg-[#D99A29]/80 rounded-full filter blur-[1px]"
                  animate={{
                    y: [-4, -20, -32],
                    opacity: [0, 0.8, 0],
                    scaleX: [0.8, 1.4, 0.5],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    delay,
                    ease: 'easeOut',
                  }}
                />
              ))}
            </motion.div>

            {/* Vintage Logo Seal Badge */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <Logo size="xl" showText={false} />
            </motion.div>
          </div>

          {/* Logo & Title */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-1"
          >
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold tracking-widest text-[#D99A29] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Independent Café • York</span>
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-serif text-white">
              Cafe at No 12
            </h1>
            <p className="text-sm text-white/80 font-light italic">
              Dringhouses • Specialty Coffee & Homemade Bakes
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="mt-8 flex items-center gap-2 text-xs text-[#D99A29] font-bold"
          >
            <span className="w-2 h-2 rounded-full bg-[#D99A29] animate-pulse" />
            <span>Walk-ins welcome • Dog friendly</span>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
