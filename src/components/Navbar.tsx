import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, ShoppingBag, Volume2, VolumeX, Sparkles, Phone, MapPin } from 'lucide-react';
import { LiveStatusBadge } from './LiveStatusBadge';
import { Logo } from './Logo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenTakeaway: () => void;
  onOpenQuiz: () => void;
  isAudioPlaying: boolean;
  toggleAudio: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenTakeaway,
  onOpenQuiz,
  isAudioPlaying,
  toggleAudio,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'specials', label: 'Daily Specials' },
    { id: 'about', label: 'Our Story' },
    { id: 'gallery', label: 'Gallery & Dogs' },
    { id: 'contact', label: 'Find Us' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1C1E21]/95 text-white backdrop-blur-md shadow-lg py-2.5 border-b border-white/10'
          : 'bg-[#1C1E21] text-white py-3.5 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => {
            setActiveTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-left cursor-pointer"
        >
          <Logo size="md" />
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 backdrop-blur-md p-1 rounded-full border border-white/10">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                if (link.id === 'home') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === link.id
                  ? 'bg-[#D99A29] text-[#1C1E21] font-bold shadow-md'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Action Controls */}
        <div className="hidden lg:flex items-center gap-3">
          <LiveStatusBadge />

          {/* Coffee Quiz Match Button */}
          <button
            onClick={onOpenQuiz}
            className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Find your drink & bake match"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D99A29]" />
            <span>Quiz</span>
          </button>

          {/* Ambient Audio Toggle */}
          <button
            onClick={toggleAudio}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer"
            title={isAudioPlaying ? 'Mute Cafe Ambience Sound' : 'Play Cafe Ambience Sound'}
          >
            {isAudioPlaying ? (
              <Volume2 className="w-4 h-4 text-[#D99A29] animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4 opacity-70" />
            )}
          </button>

          {/* Quick Takeaway Basket Button */}
          <button
            onClick={onOpenTakeaway}
            className="px-4 py-2 rounded-md bg-[#D99A29] hover:bg-[#c58b23] text-[#1C1E21] text-xs uppercase tracking-wider font-bold flex items-center gap-2 shadow-md transition-all hover:scale-105 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Takeaway Order</span>
          </button>
        </div>

        {/* Mobile Hamburger Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenTakeaway}
            className="p-2 rounded-full bg-[#D99A29] text-[#1C1E21] shadow-md"
            title="Takeaway Order"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/10 text-white border border-white/20"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1C1E21] border-b border-white/15 px-4 pt-3 pb-6 space-y-3 animate-fadeIn text-white">
          <div className="py-2">
            <LiveStatusBadge />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  setMobileMenuOpen(false);
                  if (link.id === 'home') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className={`px-4 py-2.5 rounded-xl text-left text-xs uppercase tracking-wider font-semibold transition-all ${
                  activeTab === link.id
                    ? 'bg-[#D99A29] text-[#1C1E21] font-bold'
                    : 'bg-white/5 text-white/80 hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenQuiz();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#D99A29]" />
              <span>Find My Coffee Match Quiz</span>
            </button>

            <button
              onClick={() => {
                onOpenTakeaway();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-[#D99A29] text-[#1C1E21] text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 shadow-md"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Takeaway Order Quick Calc</span>
            </button>

            <div className="flex items-center justify-between text-xs text-white/60 pt-2 px-1">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> 12 Tadcaster Rd, York
              </span>
              <a href="tel:01904701212" className="flex items-center gap-1 text-[#D99A29] font-bold">
                <Phone className="w-3.5 h-3.5" /> 01904 701212
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
