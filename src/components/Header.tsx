import React from 'react';
import { Language, UserProfile } from '../types';
import { translations } from '../data/translations';
import { Sparkles, ShoppingBag, Globe, Smartphone, Monitor, User as UserIcon, LogIn } from 'lucide-react';
import { KhatwaLogo } from './KhatwaLogo';
import { motion } from 'motion/react';

interface HeaderProps {
  lang: Language;
  onToggleLang: () => void;
  user: UserProfile;
  cartCount: number;
  onOpenCart: () => void;
  isMobileFrame: boolean;
  onToggleFrame: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  user,
  cartCount,
  onOpenCart,
  isMobileFrame,
  onToggleFrame,
}) => {
  const t = translations[lang];

  return (
    <header className="bg-white/90 backdrop-blur-xl border-b border-emerald-100/80 sticky top-0 z-30 shadow-xs">
      {/* Top Banner Accent with Brand Gradient */}
      <div className="h-1.5 w-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-500" />

      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Logo Component strictly matching uploaded picture */}
          <KhatwaLogo size={42} className="shadow-md rounded-[12px] overflow-hidden shrink-0" />

          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span 
                className="font-extrabold text-[24px] sm:text-[27px] tracking-tight text-slate-900 font-reem-kufi leading-none"
                style={{ fontFamily: "'Reem Kufi', sans-serif" }}
              >
                {t.appName}
              </span>
              <span className="text-[10px] sm:text-xs px-1.5 py-0.5 bg-gradient-to-r from-red-100 via-amber-100 to-emerald-100 text-emerald-800 rounded-full font-bold border border-emerald-200/60">
                TN 🇹🇳
              </span>
            </div>
            <p 
              className="text-[13px] font-bold text-emerald-800 font-kufi tracking-wide mt-0.5 leading-[14.75px]"
              style={{ fontSize: '13px', lineHeight: '14.75px', fontWeight: 'bold' }}
            >
              {t.appSlogan}
            </p>
          </div>
        </div>

        {/* User Badges & Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Points Pill */}
          <div className="flex items-center gap-1 bg-amber-50 border border-amber-200/90 px-2 sm:px-2.5 py-1 rounded-full shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400 animate-pulse" />
            <span className="text-xs font-bold text-amber-900 leading-none">
              {user.pointsBalance} <span className="text-[10px] font-normal text-amber-700 hidden sm:inline">pts</span>
            </span>
          </div>

          {/* Cart Icon Trigger */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={onOpenCart}
            id="cart-trigger-btn"
            className="relative p-2 rounded-xl bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 transition-colors border border-slate-200/80 active:bg-emerald-100"
            title={t.myCart}
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce shadow-xs">
                {cartCount}
              </span>
            )}
          </motion.button>

          {/* Language Switcher */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={onToggleLang}
            id="lang-toggle-btn"
            className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-all"
            title="Changer de langue / تغيير اللغة"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-[11px] sm:text-xs">{lang === 'fr' ? 'العربية' : 'Français'}</span>
          </motion.button>

          {/* Frame View Toggle */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={onToggleFrame}
            id="frame-toggle-btn"
            className="hidden sm:flex items-center gap-1 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium border border-slate-200"
            title={isMobileFrame ? t.desktopFrameToggle : t.deviceFrameToggle}
          >
            {isMobileFrame ? <Monitor className="w-4 h-4" /> : <Smartphone className="w-4 h-4 text-emerald-600" />}
          </motion.button>
        </div>
      </div>
    </header>
  );
};


