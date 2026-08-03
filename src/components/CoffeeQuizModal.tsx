import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RefreshCw, ShoppingBag } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';
import { MenuItem } from '../types';

interface QuizProps {
  onClose: () => void;
  onAddItemToTakeaway: (item: MenuItem) => void;
}

export const CoffeeQuizModal: React.FC<QuizProps> = ({ onClose, onAddItemToTakeaway }) => {
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState({
    vibe: '',
    flavor: '',
    hunger: '',
  });

  const handleSelect = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    if (step < 3) {
      setStep(step + 1);
    } else {
      setStep(4); // Result step
    }
  };

  const getMatch = () => {
    if (answers.flavor === 'sweet' || answers.hunger === 'sweet-treat') {
      const drink = MENU_ITEMS.find((i) => i.id === 'cof4') || MENU_ITEMS[0];
      const bake = MENU_ITEMS.find((i) => i.id === 'c2') || MENU_ITEMS[12];
      return { drink, bake, pitch: 'The Sweet Indulgence Pair! Creamy blowtorched hot chocolate paired with a gooey dark chocolate brownie.' };
    } else if (answers.flavor === 'cold' || answers.vibe === 'refreshing') {
      const drink = MENU_ITEMS.find((i) => i.id === 'cof2') || MENU_ITEMS[1];
      const bake = MENU_ITEMS.find((i) => i.id === 'b1') || MENU_ITEMS[0];
      return { drink, bake, pitch: 'The Refreshing Brunch Combo! Iced vanilla oat latte paired with smashed avocado sourdough.' };
    } else if (answers.hunger === 'full-meal') {
      const drink = MENU_ITEMS.find((i) => i.id === 'cof1') || MENU_ITEMS[0];
      const bake = MENU_ITEMS.find((i) => i.id === 'b2') || MENU_ITEMS[1];
      return { drink, bake, pitch: 'The Classic No. 12 Feast! Ethically roasted flat white paired with the No. 12 Full English.' };
    } else {
      const drink = MENU_ITEMS.find((i) => i.id === 'cof1') || MENU_ITEMS[0];
      const bake = MENU_ITEMS.find((i) => i.id === 'c1') || MENU_ITEMS[11];
      return { drink, bake, pitch: 'The Artisanal Classic! Single-origin flat white paired with our fresh homemade Victoria sponge.' };
    }
  };

  const match = getMatch();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FDFBF7] rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#4A3728]/10 shadow-xl relative overflow-hidden text-[#4A3728]">
        {/* Top Header */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#4A3728]/10 text-[#4A3728] flex items-center justify-center hover:bg-[#4A3728] hover:text-white transition-colors cursor-pointer"
        >
          ✕
        </button>

        <div className="flex items-center gap-2 text-[10px] font-bold text-[#D47559] uppercase tracking-widest mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Matcher</span>
        </div>

        <h2 className="text-2xl font-serif italic text-[#4A3728] mb-4">
          Find Your Cafe No 12 Match
        </h2>

        {step < 4 && (
          <div className="w-full bg-[#4A3728]/10 h-1 rounded-full mb-6 overflow-hidden">
            <div
              className="bg-[#D47559] h-full transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="q1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#4A3728]">1. How are you feeling today?</h3>
              <div className="grid grid-cols-1 gap-2.5">
                <button
                  onClick={() => handleSelect('vibe', 'cozy')}
                  className="p-3.5 rounded-2xl bg-white border border-[#4A3728]/10 text-left hover:border-[#D47559] transition-all text-xs font-light text-[#4A3728] flex items-center justify-between cursor-pointer"
                >
                  <span>☕ Cozy & relaxed (Need warm comfort)</span>
                  <span>→</span>
                </button>
                <button
                  onClick={() => handleSelect('vibe', 'refreshing')}
                  className="p-3.5 rounded-2xl bg-white border border-[#4A3728]/10 text-left hover:border-[#D47559] transition-all text-xs font-light text-[#4A3728] flex items-center justify-between cursor-pointer"
                >
                  <span>🧊 Energized & refreshed (Chilled vibe)</span>
                  <span>→</span>
                </button>
                <button
                  onClick={() => handleSelect('vibe', 'treat')}
                  className="p-3.5 rounded-2xl bg-white border border-[#4A3728]/10 text-left hover:border-[#D47559] transition-all text-xs font-light text-[#4A3728] flex items-center justify-between cursor-pointer"
                >
                  <span>✨ In full treat mode (Indulgence time!)</span>
                  <span>→</span>
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="q2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#4A3728]">2. What flavor profile calls to you?</h3>
              <div className="grid grid-cols-1 gap-2.5">
                <button
                  onClick={() => handleSelect('flavor', 'bold')}
                  className="p-3.5 rounded-2xl bg-white border border-[#4A3728]/10 text-left hover:border-[#D47559] transition-all text-xs font-light text-[#4A3728] flex items-center justify-between cursor-pointer"
                >
                  <span>☕ Rich espresso & creamy micro-foam</span>
                  <span>→</span>
                </button>
                <button
                  onClick={() => handleSelect('flavor', 'sweet')}
                  className="p-3.5 rounded-2xl bg-white border border-[#4A3728]/10 text-left hover:border-[#D47559] transition-all text-xs font-light text-[#4A3728] flex items-center justify-between cursor-pointer"
                >
                  <span>🍫 Chocolate, vanilla & spiced marshmallow</span>
                  <span>→</span>
                </button>
                <button
                  onClick={() => handleSelect('flavor', 'cold')}
                  className="p-3.5 rounded-2xl bg-white border border-[#4A3728]/10 text-left hover:border-[#D47559] transition-all text-xs font-light text-[#4A3728] flex items-center justify-between cursor-pointer"
                >
                  <span>🍃 Iced plant-based brew or herbal tea</span>
                  <span>→</span>
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="q3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-[#4A3728]">3. What is your appetite right now?</h3>
              <div className="grid grid-cols-1 gap-2.5">
                <button
                  onClick={() => handleSelect('hunger', 'sweet-treat')}
                  className="p-3.5 rounded-2xl bg-white border border-[#4A3728]/10 text-left hover:border-[#D47559] transition-all text-xs font-light text-[#4A3728] flex items-center justify-between cursor-pointer"
                >
                  <span>🍰 A slice of homemade cake or warm pastry</span>
                  <span>→</span>
                </button>
                <button
                  onClick={() => handleSelect('hunger', 'savory-brunch')}
                  className="p-3.5 rounded-2xl bg-white border border-[#4A3728]/10 text-left hover:border-[#D47559] transition-all text-xs font-light text-[#4A3728] flex items-center justify-between cursor-pointer"
                >
                  <span>🥑 Avocado sourdough toast or poached eggs</span>
                  <span>→</span>
                </button>
                <button
                  onClick={() => handleSelect('hunger', 'full-meal')}
                  className="p-3.5 rounded-2xl bg-white border border-[#4A3728]/10 text-left hover:border-[#D47559] transition-all text-xs font-light text-[#4A3728] flex items-center justify-between cursor-pointer"
                >
                  <span>🥓 Full English breakfast or roast ham toastie</span>
                  <span>→</span>
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="q4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-5 text-[#4A3728]">
              <div className="p-4 rounded-2xl bg-[#4A3728] text-white space-y-2">
                <span className="text-[10px] text-[#D47559] font-bold uppercase tracking-widest">Your Perfect Match:</span>
                <p className="text-xs text-white/90 italic font-serif">{match.pitch}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-white border border-[#4A3728]/10 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#F5F2ED] overflow-hidden shrink-0">
                    <img src={match.drink.image} alt={match.drink.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-[9px] text-[#D47559] font-bold uppercase tracking-widest">DRINK</span>
                    <h4 className="font-serif font-bold text-xs">{match.drink.name}</h4>
                    <span className="text-xs font-mono font-bold text-[#4A3728]">{match.drink.price}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-[#4A3728]/10 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#F5F2ED] overflow-hidden shrink-0">
                    <img src={match.bake.image} alt={match.bake.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-[9px] text-[#88967B] font-bold uppercase tracking-widest">FOOD / BAKE</span>
                    <h4 className="font-serif font-bold text-xs">{match.bake.name}</h4>
                    <span className="text-xs font-mono font-bold text-[#4A3728]">{match.bake.price}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 rounded-md bg-[#1C1E21]/10 text-[#1C1E21] font-bold uppercase tracking-widest text-[10px] flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retake</span>
                </button>

                <button
                  onClick={() => {
                    onAddItemToTakeaway(match.drink);
                    onAddItemToTakeaway(match.bake);
                    onClose();
                  }}
                  className="flex-1 py-2.5 rounded-md bg-[#D99A29] hover:bg-[#c58b23] text-[#1C1E21] font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Pair to Order</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
