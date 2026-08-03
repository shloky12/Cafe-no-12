import React from 'react';
import { Dog, Heart, MapPin, Phone, Instagram, Facebook, ShoppingBag } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenTakeaway: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenTakeaway }) => {
  return (
    <footer className="bg-[#1C1E21] text-white border-t border-white/10 pt-16 pb-12 px-4">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <Logo size="md" />
            <p className="text-xs text-white/70 font-light leading-relaxed">
              Cozy independent café in Dringhouses, York. Serving specialty roasted coffee, sourdough brunch, homemade bakes, and daily counter salad boxes.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#D99A29] font-bold uppercase tracking-wider">
              <Dog className="w-4 h-4 text-[#D99A29]" />
              <span>100% Dog Friendly • Free Pupcups</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-[#D99A29]">
              Explore
            </h4>
            <ul className="space-y-2 text-xs text-white/80 font-light">
              <li>
                <button
                  onClick={() => {
                    setActiveTab('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#D99A29] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('menu')}
                  className="hover:text-[#D99A29] transition-colors cursor-pointer"
                >
                  Full Menu & Takeaway
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('specials')}
                  className="hover:text-[#D99A29] transition-colors cursor-pointer"
                >
                  Today’s Counter Specials
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('about')}
                  className="hover:text-[#D99A29] transition-colors cursor-pointer"
                >
                  Our Dringhouses Story
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('gallery')}
                  className="hover:text-[#D99A29] transition-colors cursor-pointer"
                >
                  Dogs & Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Opening Hours & Policy */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-[#D99A29]">
              Hours & Walk-Ins
            </h4>
            <div className="text-xs text-white/80 space-y-1 font-mono">
              <p className="font-bold text-white">Mon – Sat: 8:30am – 4:00pm</p>
              <p className="font-bold text-white">Sun: 9:00am – 3:30pm</p>
              <p className="pt-2 text-[11px] text-[#D99A29] font-sans font-light italic">
                ✨ No booking needed — walk in anytime!
              </p>

              <button
                onClick={onOpenTakeaway}
                className="mt-3 px-3.5 py-1.5 rounded-md bg-[#D99A29] hover:bg-[#c58b23] text-[#1C1E21] text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1.5 shadow-md transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Takeaway Order</span>
              </button>
            </div>
          </div>

          {/* Address & Social */}
          <div className="space-y-3">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-[#D99A29]">
              Find & Follow Us
            </h4>
            <div className="text-xs text-white/80 space-y-2 font-light">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-[#D47559] shrink-0 mt-0.5" />
                <span>12 Tadcaster Rd, Dringhouses, York YO24 1LH</span>
              </p>
              <p className="flex items-center gap-1.5 font-mono">
                <Phone className="w-4 h-4 text-[#88967B] shrink-0" />
                <span>01904 701212</span>
              </p>

              {/* Social Links */}
              <div className="pt-2 flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/10 hover:bg-[#D47559] text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/10 hover:bg-[#D47559] text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-white/60 font-light gap-4">
          <p>© {new Date().getFullYear()} Cafe at No 12 Ltd. All rights reserved. Dringhouses, York.</p>
          <div className="flex items-center gap-2">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-[#D47559] fill-[#D47559]" />
            <span>for specialty coffee & dog lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
