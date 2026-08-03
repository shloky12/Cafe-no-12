import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export const LiveStatusBadge: React.FC = () => {
  const [status, setStatus] = useState<{
    isOpen: boolean;
    text: string;
    subtext: string;
  }>({
    isOpen: true,
    text: 'Open Today',
    subtext: '8:30 AM – 4:00 PM',
  });

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 is Sunday, 1 is Monday, etc.
      const hours = now.getHours();
      const mins = now.getMinutes();
      const totalMins = hours * 60 + mins;

      let openMins = 8 * 60 + 30; // 8:30 AM
      let closeMins = 16 * 60; // 4:00 PM

      if (day === 0) {
        // Sunday
        openMins = 9 * 60; // 9:00 AM
        closeMins = 15 * 60 + 30; // 3:30 PM
      }

      if (totalMins >= openMins && totalMins < closeMins) {
        const remainingMins = closeMins - totalMins;
        const closeHours = Math.floor(closeMins / 60);
        const closeTimeStr = day === 0 ? '3:30 PM' : '4:00 PM';

        if (remainingMins <= 45) {
          setStatus({
            isOpen: true,
            text: `Open Now (Closing Soon in ${remainingMins}m)`,
            subtext: `Closes at ${closeTimeStr}`,
          });
        } else {
          setStatus({
            isOpen: true,
            text: 'Open Now',
            subtext: `Serving until ${closeTimeStr}`,
          });
        }
      } else {
        const openTimeStr = day === 0 ? '9:00 AM' : '8:30 AM';
        setStatus({
          isOpen: false,
          text: 'Closed Right Now',
          subtext: `Opens next at ${openTimeStr} • Walk-ins Welcome`,
        });
      }
    };

    updateStatus();
    const interval = setInterval(updateStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#2C1A14]/80 backdrop-blur-md border border-[#FAF7F2]/15 text-[#FAF7F2] text-xs font-medium shadow-md">
      <span className="relative flex h-2.5 w-2.5">
        <span
          className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
            status.isOpen ? 'bg-[#748B69]' : 'bg-amber-400'
          }`}
        ></span>
        <span
          className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
            status.isOpen ? 'bg-[#50664B]' : 'bg-amber-500'
          }`}
        ></span>
      </span>
      <Clock className="w-3.5 h-3.5 text-amber-200" />
      <span className="font-semibold text-amber-100">{status.text}</span>
      <span className="text-[#FAF7F2]/60 hidden sm:inline">• {status.subtext}</span>
    </div>
  );
};
