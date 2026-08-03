import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MENU_ITEMS } from '../data/menuData';
import { MenuItem } from '../types';
import { Search, Utensils, ShoppingBag, Check, Sparkles, AlertCircle } from 'lucide-react';
import { Logo } from './Logo';
import { BotanicalCorner } from './BotanicalCorner';

interface FullMenuProps {
  onAddItemToTakeaway: (item: MenuItem) => void;
  onOpenTakeaway: () => void;
}

export const FullMenuPage: React.FC<FullMenuProps> = ({ onAddItemToTakeaway, onOpenTakeaway }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'brunch', label: 'Brunch' },
    { id: 'sandwiches', label: 'Sandwiches' },
    { id: 'salad', label: 'Daily Salad Box' },
    { id: 'cakes', label: 'Cakes & Bakes' },
    { id: 'coffee', label: 'Specialty Coffee & Drinks' },
    { id: 'dog-menu', label: 'Dog Menu' },
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDietary = dietaryFilter === 'all'
      ? true
      : item.tags.includes(dietaryFilter as any);
    return matchesCategory && matchesSearch && matchesDietary;
  });

  const handleAdd = (item: MenuItem) => {
    onAddItemToTakeaway(item);
    setAddedNotice(item.name);
    setTimeout(() => setAddedNotice(null), 2000);
  };

  return (
    <section className="py-24 px-4 bg-[#F5EFE0] min-h-screen text-[#2A1B12]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header with Vintage Logo & Botanical Frame */}
        <div className="relative bg-[#FAF6EC] p-8 sm:p-10 rounded-2xl border-2 border-[#D99A29] shadow-lg text-center space-y-4 max-w-3xl mx-auto overflow-hidden">
          <BotanicalCorner position="top-left" />
          <BotanicalCorner position="top-right" />
          <BotanicalCorner position="bottom-left" />
          <BotanicalCorner position="bottom-right" />

          <div className="flex justify-center">
            <Logo size="lg" showText={false} />
          </div>

          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#D99A29] block">
              Dringhouses • York • Est. 2021
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-serif text-[#2A1B12] tracking-tight">
              CAFE AT NO 12 MENU
            </h1>
            <p className="text-xs sm:text-sm text-[#3E2723]/80 font-serif italic max-w-md mx-auto pt-1">
              Freshly prepared daily with locally sourced ingredients. Available for dine-in or takeaway.
            </p>
          </div>
        </div>

        {/* Walk-In & Takeaway Notice Banner */}
        <div className="bg-[#1C1E21] text-white p-4 sm:p-5 rounded-xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 border-2 border-[#D99A29]">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-full bg-[#D99A29] text-[#1C1E21] flex items-center justify-center shrink-0 font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-bold text-sm text-[#D99A29]">No Reservations Needed — Just Walk In!</span>
              <span className="text-xs text-white/80">Takeaway available on all breakfasts, coffees, bakes & salad boxes.</span>
            </div>
          </div>

          <button
            onClick={onOpenTakeaway}
            className="px-5 py-2.5 rounded-md bg-[#D99A29] hover:bg-[#c58b23] text-[#1C1E21] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Calculate Takeaway Order</span>
          </button>
        </div>

        {/* Search & Filters Controls */}
        <div className="bg-[#FAF6EC] p-5 rounded-2xl border-2 border-[#D99A29]/60 shadow-md space-y-4 relative">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#3E2723]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search sourdough, flat white, cakes, salad box..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-md bg-white border border-[#D99A29]/40 text-xs sm:text-sm text-[#2A1B12] focus:outline-none focus:ring-2 focus:ring-[#D99A29]"
              />
            </div>

            {/* Dietary Filter */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar shrink-0">
              <span className="text-xs font-bold text-[#3E2723] uppercase tracking-wider mr-1 hidden sm:inline">Dietary:</span>
              {[
                { id: 'all', label: 'All' },
                { id: 'V', label: 'Vegetarian (V)' },
                { id: 'VG', label: 'Vegan (VG)' },
                { id: 'GF', label: 'Gluten-Free (GF)' },
              ].map((diet) => (
                <button
                  key={diet.id}
                  onClick={() => setDietaryFilter(diet.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    dietaryFilter === diet.id
                      ? 'bg-[#586B4D] text-white'
                      : 'bg-white hover:bg-[#F5EFE0] text-[#3E2723] border border-[#D99A29]/40'
                  }`}
                >
                  {diet.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar border-t border-[#D99A29]/30 pt-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider shrink-0 transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#D99A29] text-[#1C1E21] shadow-md'
                    : 'bg-white hover:bg-[#F5EFE0] text-[#2A1B12] border border-[#D99A29]/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items List */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#FAF6EC] rounded-2xl border-2 border-[#D99A29]/40 space-y-3">
            <AlertCircle className="w-10 h-10 text-[#D99A29] mx-auto" />
            <h3 className="font-bold text-lg text-[#2A1B12] font-serif">No items found</h3>
            <p className="text-xs text-[#3E2723]/70">Try clearing your search query or dietary filters.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setDietaryFilter('all');
                setActiveCategory('all');
              }}
              className="px-4 py-2 rounded-md bg-[#2A1B12] text-white text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-[#FAF6EC] p-5 rounded-2xl border-2 border-[#D99A29]/50 shadow-md hover:shadow-lg transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between group relative overflow-hidden"
              >
                <BotanicalCorner position="top-right" className="opacity-40" />

                {/* Thumb */}
                <div className="w-full sm:w-28 h-28 rounded-xl overflow-hidden bg-white shrink-0 relative border border-[#D99A29]/30">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 bg-[#2A1B12] text-[#D99A29] text-[11px] font-bold px-2 py-0.5 rounded-md font-mono border border-[#D99A29]/40">
                    {item.price}
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold text-[#D99A29] uppercase tracking-wider font-mono">
                      {item.category}
                    </span>
                    {item.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className={`text-[9px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider ${
                          tag === 'Popular'
                            ? 'bg-[#D99A29]/20 text-[#2A1B12]'
                            : tag === 'V'
                            ? 'bg-[#586B4D]/20 text-[#586B4D]'
                            : tag === 'VG'
                            ? 'bg-[#586B4D]/20 text-[#586B4D]'
                            : tag === 'GF'
                            ? 'bg-purple-100 text-purple-900'
                            : 'bg-[#2A1B12]/10 text-[#2A1B12]'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-serif font-bold text-lg text-[#2A1B12] group-hover:text-[#D99A29] transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-xs text-[#3E2723]/80 leading-relaxed font-serif italic">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2 text-[11px] text-[#586B4D] font-bold pt-1">
                    <ShoppingBag className="w-3 h-3" />
                    <span>⚡ Available for Takeaway</span>
                  </div>
                </div>

                {/* Action */}
                <div className="w-full sm:w-auto pt-2 sm:pt-0">
                  <button
                    onClick={() => handleAdd(item)}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-md bg-[#D99A29] hover:bg-[#c58b23] text-[#1C1E21] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all hover:scale-105 cursor-pointer shadow-md"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>+ Takeaway</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Toast Notice */}
      {addedNotice && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#2A1B12] text-white px-4 py-3 rounded-xl shadow-2xl border-2 border-[#D99A29] flex items-center gap-2 text-xs font-bold animate-slideUp">
          <Check className="w-4 h-4 text-emerald-300" />
          <span>Added "{addedNotice}" to Takeaway Basket!</span>
        </div>
      )}
    </section>
  );
};
