import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Navigation, Dog, Car, Sparkles, ExternalLink } from 'lucide-react';
import { LiveStatusBadge } from './LiveStatusBadge';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 px-4 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#4A3728]/10 pb-6 gap-4">
          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-[#4A3728]/50">Dringhouses, York</h2>
            <p className="text-3xl sm:text-4xl font-serif italic text-[#4A3728] mt-1">Visit Cafe at No 12</p>
          </div>
          <p className="text-xs max-w-sm text-[#4A3728]/70 font-light">
            Located on Tadcaster Road opposite Dringhouses Library, a short walk from Knavesmire & York Racecourse.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-[#4A3728] text-white p-6 sm:p-8 rounded-3xl shadow-sm border border-white/10 space-y-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] text-white/60 uppercase font-bold tracking-widest block">Status</span>
                <LiveStatusBadge />
              </div>
              <div className="w-10 h-10 rounded-full bg-[#D47559] text-white flex items-center justify-center font-serif italic font-bold text-lg">
                12
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <span className="text-[10px] text-[#D47559] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#D47559]" /> Location & Address
              </span>
              <p className="text-base font-bold text-white">
                12 Tadcaster Road, Dringhouses, York YO24 1LH
              </p>
              <p className="text-xs text-white/70 font-light">
                Opposite Dringhouses Library • Free street parking nearby & bus stops right outside.
              </p>
            </div>

            {/* Opening Hours Table */}
            <div className="space-y-3 pt-2">
              <span className="text-[10px] text-[#88967B] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#88967B]" /> Opening Hours
              </span>
              <div className="space-y-1.5 text-xs text-white/90 bg-white/5 p-4 rounded-2xl border border-white/10 font-mono">
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span>Monday – Friday</span>
                  <span className="font-bold text-white">8:30 AM – 4:00 PM</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/10">
                  <span>Saturday</span>
                  <span className="font-bold text-white">8:30 AM – 4:00 PM</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Sunday</span>
                  <span className="font-bold text-white">9:00 AM – 3:30 PM</span>
                </div>
              </div>
            </div>

            {/* Direct Contact & Social */}
            <div className="pt-2 space-y-2 text-xs text-white/80 font-mono">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D47559]" />
                <a href="tel:01904701212" className="hover:text-amber-200 font-semibold">01904 701212</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D47559]" />
                <a href="mailto:hello@cafeatno12.co.uk" className="hover:text-amber-200 font-semibold">hello@cafeatno12.co.uk</a>
              </div>
            </div>

            {/* Directions Link Button */}
            <a
              href="https://maps.google.com/?q=12+Tadcaster+Rd,+Dringhouses,+York+YO24+1LH"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-sm bg-[#D47559] hover:bg-[#c2654a] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <Navigation className="w-4 h-4" />
              <span>Google Maps Directions</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          {/* Right Map Visual Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 space-y-4"
          >
            {/* Interactive Map Wrapper */}
            <div className="relative rounded-3xl overflow-hidden shadow-sm border border-[#4A3728]/10 h-96 bg-[#FDFBF7]">
              <iframe
                title="Cafe at No 12 Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2348.649298319124!2d-1.1012356!3d53.9405615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487931089ad171c7%3A0xb35a9f5d34fb05c!2s12%20Tadcaster%20Rd%2C%20Dringhouses%2C%20York%20YO24%201LH!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
                className="w-full h-full border-0 filter contrast-[1.05]"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />

              {/* Floating Overlay Badge */}
              <div className="absolute top-4 left-4 bg-[#4A3728]/95 backdrop-blur-md text-white p-3.5 rounded-2xl shadow-sm text-xs space-y-1 max-w-xs border border-white/10">
                <span className="font-bold text-[#D47559] flex items-center gap-1 uppercase tracking-wider text-[10px]">
                  <Sparkles className="w-3.5 h-3.5" /> Cafe at No 12 Ltd
                </span>
                <p className="text-[11px] text-white/80 font-light">Walk-in only cafe • Dog friendly • Takeaway available</p>
              </div>
            </div>

            {/* Travel & Parking Tips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-4.5 rounded-2xl border border-[#4A3728]/10 flex items-start gap-3 shadow-sm">
                <Car className="w-5 h-5 text-[#D47559] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#4A3728]">Parking & Buses</h4>
                  <p className="text-[11px] text-[#4A3728]/70 font-light leading-relaxed mt-0.5">
                    Free street parking along St Helen’s Road & Slingsby Grove. First Bus #4, #84, #844 stop right outside.
                  </p>
                </div>
              </div>

              <div className="bg-white p-4.5 rounded-2xl border border-[#4A3728]/10 flex items-start gap-3 shadow-sm">
                <Dog className="w-5 h-5 text-[#88967B] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#4A3728]">Knavesmire Dog Walks</h4>
                  <p className="text-[11px] text-[#4A3728]/70 font-light leading-relaxed mt-0.5">
                    Just a 3-minute stroll to Knavesmire parkland — perfect for a pre- or post-brunch dog walk!
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
