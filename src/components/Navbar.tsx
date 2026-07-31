import React from 'react';
import { Language, UserProfile } from '../types';
import { translations } from '../data/translations';
import { Sprout, Ticket, ShoppingCart, GraduationCap, MapPin, LogIn, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';

export type TabType = 'savoirs' | 'culture' | 'market' | 'workshops' | 'community';

interface NavbarProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  lang: Language;
  isLoggedIn: boolean;
  onOpenAuth: () => void;
  user: UserProfile;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onChangeTab,
  lang,
  isLoggedIn,
  onOpenAuth,
  user,
}) => {
  const t = translations[lang];

  const tabs: Array<{ id: TabType; label: string; icon: React.ReactNode }> = [
    {
      id: 'savoirs',
      label: t.tabSavoirs,
      icon: <Sprout className="w-5 h-5" />,
    },
    {
      id: 'culture',
      label: t.tabCulture,
      icon: <Ticket className="w-5 h-5" />,
    },
    {
      id: 'market',
      label: t.tabMarket,
      icon: <ShoppingCart className="w-5 h-5" />,
    },
    {
      id: 'workshops',
      label: t.tabWorkshops,
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      id: 'community',
      label: t.tabCommunity,
      icon: <MapPin className="w-5 h-5" />,
    },
  ];

  return (
    <nav className="fixed bottom-2 left-2 right-2 sm:bottom-4 sm:left-1/2 sm:-translate-x-1/2 z-40 max-w-xl w-auto mx-auto">
      <div className="bg-white/95 backdrop-blur-xl border border-slate-200/90 shadow-2xl rounded-2xl py-1.5 px-2 flex items-center justify-around gap-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <motion.button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              onClick={() => onChangeTab(tab.id)}
              whileTap={{ scale: 0.92 }}
              className={`relative flex flex-col items-center justify-center py-1.5 px-2 rounded-xl transition-all duration-200 flex-1 min-w-0 ${
                isActive ? 'text-emerald-900 font-bold' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabBackground"
                  className="absolute inset-0 bg-emerald-100/90 rounded-xl -z-10 border border-emerald-200/80"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}

              <div
                className={`p-1 rounded-lg transition-transform ${
                  isActive ? 'text-emerald-700' : 'text-slate-500'
                }`}
              >
                {tab.icon}
              </div>
              <span className={`text-[10px] tracking-tight text-center truncate w-full ${isActive ? 'font-bold text-emerald-900' : 'font-medium'}`}>
                {tab.label}
              </span>
            </motion.button>
          );
        })}

        {/* Unique Coloured Login / Profile Button */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={onOpenAuth}
          id="nav-auth-btn"
          className={`flex flex-col items-center justify-center py-1.5 px-2.5 rounded-xl transition-all duration-200 shrink-0 text-white shadow-md ${
            isLoggedIn
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold border border-amber-300/60'
              : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 border border-indigo-400/40'
          }`}
          title={isLoggedIn ? t.myAccount : t.login}
        >
          <div className="p-0.5">
            {isLoggedIn ? (
              <UserIcon className="w-5 h-5 text-slate-950" />
            ) : (
              <LogIn className="w-5 h-5 text-white" />
            )}
          </div>
          <span className="text-[10px] tracking-tight text-center truncate w-full font-bold">
            {isLoggedIn ? user.name.split(' ')[0] : t.login}
          </span>
        </motion.button>
      </div>
    </nav>
  );
};


