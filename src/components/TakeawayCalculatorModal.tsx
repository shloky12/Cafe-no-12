import React, { useState } from 'react';
import { MenuItem, TakeawayItem } from '../types';
import { ShoppingBag, Trash2, Plus, Minus, Clock, Check, Copy } from 'lucide-react';

interface TakeawayProps {
  basket: TakeawayItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBasket: () => void;
  onClose: () => void;
}

export const TakeawayCalculatorModal: React.FC<TakeawayProps> = ({
  basket,
  onUpdateQuantity,
  onRemoveItem,
  onClearBasket,
  onClose,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [pickupTime, setPickupTime] = useState('15 mins');
  const [copied, setCopied] = useState(false);

  const calculateTotal = () => {
    return basket.reduce((acc, curr) => {
      const p = parseFloat(curr.item.price.replace('£', ''));
      return acc + p * curr.quantity;
    }, 0);
  };

  const total = calculateTotal();

  const handleCopySummary = () => {
    const summaryLines = [
      `☕ Cafe at No 12 - Takeaway Order`,
      `Customer: ${customerName || 'Walk-in Guest'}`,
      `Estimated Pickup: ${pickupTime}`,
      `-----------------------------`,
      ...basket.map((i) => `${i.quantity}x ${i.item.name} (${i.item.price})`),
      `-----------------------------`,
      `Total: £${total.toFixed(2)}`,
      `Location: 12 Tadcaster Rd, Dringhouses, York YO24 1LH`,
    ];
    navigator.clipboard.writeText(summaryLines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FDFBF7] rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#4A3728]/10 shadow-xl relative max-h-[90vh] flex flex-col justify-between text-[#4A3728]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#4A3728]/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#88967B] text-white flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl font-serif italic text-[#4A3728]">
                Takeaway Order Calculator
              </h2>
              <span className="text-[10px] uppercase tracking-wider font-mono text-[#4A3728]/60">12 Tadcaster Rd, Dringhouses</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#4A3728]/10 text-[#4A3728] flex items-center justify-center hover:bg-[#4A3728] hover:text-white transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Basket List Body */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3 my-2 pr-1 no-scrollbar">
          {basket.length === 0 ? (
            <div className="text-center py-10 space-y-3 text-[#4A3728]">
              <ShoppingBag className="w-12 h-12 text-[#D47559] mx-auto opacity-30" />
              <p className="font-bold text-xs uppercase tracking-wider">Your takeaway basket is empty</p>
              <p className="text-xs font-light text-[#4A3728]/60 max-w-xs mx-auto">
                Explore our menu and click "+ Takeaway" on breakfasts, coffees, cakes or salad boxes!
              </p>
            </div>
          ) : (
            basket.map(({ item, quantity }) => (
              <div
                key={item.id}
                className="bg-white p-3.5 rounded-2xl border border-[#4A3728]/10 flex items-center justify-between gap-3 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F5F2ED] overflow-hidden shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-serif font-bold text-xs text-[#4A3728] truncate">{item.name}</h4>
                  <span className="text-xs font-mono font-bold text-[#D47559]">{item.price}</span>
                </div>

                <div className="flex items-center gap-2 bg-[#F5F2ED] p-1 rounded-xl border border-[#4A3728]/10">
                  <button
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="p-1 rounded-lg hover:bg-[#4A3728]/10 text-[#4A3728] transition-colors cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs font-bold font-mono px-1.5 text-[#4A3728]">{quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="p-1 rounded-lg hover:bg-[#4A3728]/10 text-[#4A3728] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="p-1.5 text-rose-500 hover:text-rose-700 transition-colors cursor-pointer"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer & Order Calculation */}
        {basket.length > 0 && (
          <div className="border-t border-[#4A3728]/10 pt-4 space-y-4">
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#4A3728]/70 mb-1">Name (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Sarah"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#4A3728]/10 text-xs text-[#4A3728]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#4A3728]/70 mb-1">Pickup Time</label>
                <select
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#4A3728]/10 text-xs text-[#4A3728]"
                >
                  <option value="10 mins">In ~10 Mins</option>
                  <option value="15 mins">In ~15 Mins</option>
                  <option value="20 mins">In ~20 Mins</option>
                  <option value="Asap">Walk-in ASAP</option>
                </select>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#4A3728] text-white flex items-center justify-between">
              <div>
                <span className="text-[10px] text-white/60 font-bold uppercase tracking-widest block">Estimated Total</span>
                <span className="text-xl font-mono font-bold text-white">
                  £{total.toFixed(2)}
                </span>
              </div>
              <div className="text-right text-[10px] text-white/80 font-mono">
                <span className="flex items-center gap-1 justify-end">
                  <Clock className="w-3 h-3 text-[#D47559]" /> Prep: ~10–15 mins
                </span>
                <span className="text-white/60">No prepay needed!</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onClearBasket}
                className="px-3 py-2.5 rounded-sm bg-[#4A3728]/10 text-[#4A3728] font-bold uppercase tracking-widest text-[10px] cursor-pointer"
              >
                Clear
              </button>

              <button
                onClick={handleCopySummary}
                className="flex-1 py-2.5 rounded-sm bg-[#D47559] hover:bg-[#c2654a] text-white font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>Summary Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Takeaway Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
