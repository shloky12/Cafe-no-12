import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS } from '../data/menuData';
import { MenuItem } from '../types';
import { Coffee, Utensils, Cake, Salad, Sandwich, Dog, ShoppingBag, Eye, ArrowRight, Check } from 'lucide-react';
import { BotanicalCorner } from './BotanicalCorner';

interface MenuPreviewProps {
  onFullMenuClick: () => void;
  onAddItemToTakeaway: (item: MenuItem) => void;
}

export const MenuPreview: React.FC<MenuPreviewProps> = ({ onFullMenuClick, onAddItemToTakeaway }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeItemModal, setActiveItemModal] = useState<MenuItem | null>(null);
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Highlights', icon: Utensils },
    { id: 'breakfast', label: 'Breakfast', icon: Utensils },
    { id: 'brunch', label: 'Brunch', icon: Utensils },
    { id: 'sandwiches', label: 'Sandwiches', icon: Sandwich },
    { id: 'cakes', label: 'Cakes & Bakes', icon: Cake },
    { id: 'coffee', label: 'Coffee & Drinks', icon: Coffee },
    { id: 'salad', label: 'Salad Box', icon: Salad },
    { id: 'dog-menu', label: 'Dog Menu', icon: Dog },
  ];

  const filteredItems = selectedCategory === 'all'
    ? MENU_ITEMS.filter((item) => item.tags.includes('Popular') || item.tags.includes('Chef Special')).slice(0, 8)
    : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const handleQuickAdd = (item: MenuItem) => {
    onAddItemToTakeaway(item);
    setAddedNotice(item.name);
    setTimeout(() => setAddedNotice(null), 2000);
  };

  return (
    <section id="menu-preview" className="py-16 sm:py-24 px-4 bg-[#F8F6F0] text-[#1E2023]">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#1E2023]/10 pb-6 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D99A29]">Our New Product</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-[#1E2023] mt-1">Specialty Coffee & Homemade Bakes</h2>
          </div>
          <p className="text-xs max-w-sm text-[#1E2023]/70 font-light">
            Smashed avocado sourdough, specialty flat whites, counter salads & daily baked cakes in York.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 no-scrollbar">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs uppercase font-bold tracking-wider flex items-center gap-2 shrink-0 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#D99A29] text-[#1C1E21] shadow-md'
                    : 'bg-white hover:bg-[#EFEAD9] text-[#1E2023]/80 border border-[#1E2023]/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6 }}
                className="bg-[#FAF6EC] rounded-2xl overflow-hidden border-2 border-[#D99A29]/50 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group relative"
              >
                <BotanicalCorner position="top-right" className="opacity-40 z-10" />

                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-[#F5EFE0] border-b border-[#D99A29]/30">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2A1B12]/60 via-transparent to-transparent opacity-60" />

                  {/* Price Tag */}
                  <div className="absolute top-3 right-3 bg-[#2A1B12] text-[#D99A29] font-mono text-xs font-bold px-3 py-1 rounded-md border border-[#D99A29]/40 shadow-md">
                    {item.price}
                  </div>

                  {/* Takeaway Tag */}
                  <div className="absolute bottom-3 left-3 bg-[#FAF6EC]/95 text-[#2A1B12] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md flex items-center gap-1 shadow-sm border border-[#D99A29]/30">
                    <ShoppingBag className="w-3 h-3 text-[#D99A29]" />
                    <span>Takeaway Ready</span>
                  </div>

                  {/* Quick Peek Overlay */}
                  <button
                    onClick={() => setActiveItemModal(item)}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity text-white uppercase text-[10px] tracking-widest font-bold gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-[#D99A29]" />
                    <span>Quick View</span>
                  </button>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap gap-1">
                      {item.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className={`text-[9px] px-2 py-0.5 rounded-md font-bold uppercase tracking-widest ${
                            tag === 'Popular'
                              ? 'bg-[#D99A29]/20 text-[#2A1B12]'
                              : tag === 'V'
                              ? 'bg-[#586B4D]/20 text-[#586B4D]'
                              : tag === 'VG'
                              ? 'bg-[#586B4D]/20 text-[#586B4D]'
                              : 'bg-[#2A1B12]/10 text-[#2A1B12]'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-base font-bold font-serif text-[#2A1B12] group-hover:text-[#D99A29] transition-colors leading-snug">
                      {item.name}
                    </h3>

                    <p className="text-xs text-[#3E2723]/80 line-clamp-2 leading-relaxed font-serif italic">
                      {item.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-[#D99A29]/30 flex items-center justify-between">
                    <button
                      onClick={() => setActiveItemModal(item)}
                      className="text-xs uppercase tracking-wider font-bold text-[#3E2723] hover:text-[#D99A29] transition-colors cursor-pointer"
                    >
                      Details
                    </button>

                    <button
                      onClick={() => handleQuickAdd(item)}
                      className="px-3.5 py-1.5 rounded-md bg-[#D99A29] hover:bg-[#c58b23] text-[#1C1E21] text-xs font-bold uppercase tracking-widest flex items-center gap-1 transition-all cursor-pointer shadow-md"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Order</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View Full Menu CTA */}
        <div className="text-center pt-6">
          <button
            onClick={onFullMenuClick}
            className="px-8 py-3.5 rounded-sm bg-[#4A3728] hover:bg-[#38291e] text-[#FDFBF7] text-xs uppercase tracking-widest font-semibold inline-flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <span>Full Categorized Menu</span>
            <ArrowRight className="w-4 h-4 text-[#D47559]" />
          </button>
        </div>
      </div>

      {/* Item Modal */}
      {activeItemModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#FDFBF7] rounded-3xl max-w-md w-full overflow-hidden shadow-xl border border-[#4A3728]/10 relative">
            <button
              onClick={() => setActiveItemModal(null)}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#4A3728]/80 text-white flex items-center justify-center hover:bg-[#4A3728] transition-colors cursor-pointer"
            >
              ✕
            </button>

            <div className="h-56 relative bg-[#4A3728]">
              <img
                src={activeItemModal.image}
                alt={activeItemModal.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A3728] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] text-[#D47559] font-bold uppercase tracking-widest">
                  {activeItemModal.category}
                </span>
                <h3 className="text-xl font-bold font-serif text-white">
                  {activeItemModal.name}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-4 text-[#4A3728]">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono font-bold text-[#D47559]">{activeItemModal.price}</span>
                <span className="px-3 py-1 rounded-full bg-[#88967B]/15 text-[#88967B] font-bold text-[10px] uppercase tracking-widest flex items-center gap-1">
                  <ShoppingBag className="w-3.5 h-3.5" /> Takeaway Ready
                </span>
              </div>

              <p className="text-sm text-[#4A3728]/80 leading-relaxed font-light">
                {activeItemModal.description}
              </p>

              <div className="p-3 rounded-2xl bg-white border border-[#4A3728]/10 text-xs text-[#4A3728]/70 space-y-1">
                <p className="font-bold text-[#4A3728] uppercase text-[10px] tracking-wider">⚡ How to Order:</p>
                <p>No booking needed! Simply visit us in Dringhouses or order takeaway directly at the counter.</p>
              </div>

              <button
                onClick={() => {
                  handleQuickAdd(activeItemModal);
                  setActiveItemModal(null);
                }}
                className="w-full py-3.5 rounded-sm bg-[#D47559] hover:bg-[#c2654a] text-white uppercase text-xs tracking-widest font-semibold flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Takeaway Basket</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Added Notice Toast */}
      {addedNotice && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#88967B] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
          <Check className="w-4 h-4 text-emerald-300" />
          <span>Added "{addedNotice}" to Basket!</span>
        </div>
      )}
    </section>
  );
};
