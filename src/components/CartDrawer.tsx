import React from 'react';
import { CartItem, Language } from '../types';
import { translations } from '../data/translations';
import { ShoppingBag, Trash2, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  lang: Language;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  lang,
  onRemoveItem,
  onCheckout,
}) => {
  const t = translations[lang];

  if (!isOpen) return null;

  const totalTND = cartItems.reduce((acc, item) => {
    const price = item.item.priceTND;
    return acc + price * item.quantity;
  }, 0);

  const totalBonusPoints = cartItems.reduce((acc, item) => {
    const pts = item.item.bonusPoints;
    return acc + pts * item.quantity;
  }, 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto animate-in slide-in-from-right">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-emerald-700" />
              <h2 className="font-extrabold text-slate-900 text-lg">{t.myCart}</h2>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                {cartItems.length}
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm"
            >
              ✕
            </button>
          </div>

          {/* Items List */}
          {cartItems.length === 0 ? (
            <div className="py-16 text-center text-slate-400 space-y-2">
              <ShoppingBag className="w-12 h-12 mx-auto stroke-1" />
              <p className="text-sm font-medium">{t.emptyCart}</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((ci) => {
                const name = 'name' in ci.item ? ci.item.name[lang] : ci.item.title[lang];
                return (
                  <div
                    key={ci.id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200/80 gap-3"
                  >
                    <img
                      src={ci.item.image}
                      alt={name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-900 text-xs truncate">{name}</h4>
                      <span className="text-xs text-slate-600 font-semibold block">
                        {ci.item.priceTND} TND x {ci.quantity}
                      </span>
                      <span className="text-[10px] text-amber-700 font-bold flex items-center gap-0.5 mt-0.5">
                        <Sparkles className="w-3 h-3 text-amber-500 fill-amber-400" />
                        +{ci.item.bonusPoints * ci.quantity} pts bonus
                      </span>
                    </div>

                    <button
                      onClick={() => onRemoveItem(ci.id)}
                      className="text-slate-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div className="border-t border-slate-100 pt-4 space-y-3">
            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center justify-between text-xs font-bold">
              <span>{t.bonusPointsGained}:</span>
              <span className="text-sm text-amber-800">+{totalBonusPoints} {t.ecoPoints}</span>
            </div>

            <div className="flex items-center justify-between text-slate-900 font-extrabold text-lg">
              <span>{t.totalTND}:</span>
              <span className="text-emerald-700">{totalTND} TND</span>
            </div>

            <button
              onClick={onCheckout}
              id="cart-checkout-btn"
              className="w-full py-3 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.checkoutBtn}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
