import React, { useState } from 'react';
import { Language, UserProfile } from '../types';
import { translations } from '../data/translations';
import { KhatwaLogo } from './KhatwaLogo';
import { User, Lock, Mail, MapPin, CheckSquare, Square, LogOut, Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  user: UserProfile;
  isLoggedIn: boolean;
  onLoginSuccess: (user: Partial<UserProfile>, rememberMe: boolean) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  lang,
  user,
  isLoggedIn,
  onLoginSuccess,
  onLogout,
}) => {
  const t = translations[lang];

  const [mode, setMode] = useState<'login' | 'register'>('login');
  
  // Form fields
  const [email, setEmail] = useState('amina.mansour@gmail.com');
  const [password, setPassword] = useState('••••••••');
  const [name, setName] = useState('');
  const [city, setCity] = useState('Tunis');
  const [rememberMe, setRememberMe] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      onLoginSuccess(
        {
          name: email.split('@')[0] ? email.split('@')[0].replace('.', ' ') : 'Citoyen Éco',
          city: city || 'Tunis',
        },
        rememberMe
      );
    } else {
      onLoginSuccess(
        {
          name: name || 'Nouveau Citoyen Éco',
          city: city || 'Tunis',
          pointsBalance: 150, // Welcome bonus points!
          totalPointsEarned: 150,
        },
        rememberMe
      );
    }
    onClose();
  };

  const handleQuickDemoLogin = (demoName: string, demoCity: string, points: number) => {
    onLoginSuccess(
      {
        name: demoName,
        city: demoCity,
        pointsBalance: points,
        totalPointsEarned: points,
      },
      rememberMe
    );
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className="bg-white rounded-t-[32px] sm:rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto"
        >
          {/* Mobile Handle Pill */}
          <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm transition-colors z-10"
          >
            ✕
          </button>

          {/* If already logged in: View Profile & Logout Card */}
          {isLoggedIn ? (
            <div className="space-y-5 pt-2">
              <div className="text-center space-y-2">
                <KhatwaLogo size={54} className="mx-auto shadow-md rounded-2xl" />
                <h3 
                  className="text-xl font-extrabold text-slate-900 font-reem-kufi"
                  style={{ fontFamily: "'Reem Kufi', sans-serif" }}
                >
                  {t.myAccount}
                </h3>
                <p className="text-xs text-emerald-800 font-semibold">
                  {t.loggedInAs} <span className="font-extrabold text-slate-900">{user.name}</span>
                </p>
              </div>

              {/* Stats Card */}
              <div className="bg-gradient-to-br from-emerald-50 via-amber-50 to-emerald-100/50 p-4 rounded-2xl border border-emerald-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700">{t.myBalance}</span>
                  <span className="text-lg font-black text-amber-900 flex items-center gap-1">
                    <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
                    {user.pointsBalance} <span className="text-xs font-normal">pts</span>
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-600 border-t border-emerald-200/60 pt-2">
                  <span>📍 {user.city}</span>
                  <span className="font-semibold text-emerald-800">🌱 {user.completedActionsCount} Actions validées</span>
                </div>
              </div>

              {/* Session Persistent Info */}
              <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl text-slate-600 text-xs border border-slate-200/70">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.sessionSaved} (Connecté automatiquement)</span>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col gap-2">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={onLogout}
                  className="w-full py-3 rounded-2xl bg-red-50 hover:bg-red-100 text-red-700 font-bold text-xs border border-red-200 flex items-center justify-center gap-2 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t.logout}</span>
                </motion.button>

                <button
                  onClick={onClose}
                  className="w-full py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                >
                  Fermer
                </button>
              </div>
            </div>
          ) : (
            /* Login & Registration Form */
            <div className="space-y-4">
              {/* Header Header Brand */}
              <div className="text-center space-y-1">
                <KhatwaLogo size={48} className="mx-auto shadow-md rounded-2xl" />
                <h3 
                  className="text-lg sm:text-xl font-extrabold text-slate-900 font-reem-kufi"
                  style={{ fontFamily: "'Reem Kufi', sans-serif" }}
                >
                  {mode === 'login' ? t.welcomeBack : t.createAccountTitle}
                </h3>
              </div>

              {/* Tab Selector: Login vs Register */}
              <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200/80">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className={`flex-1 py-2 text-xs font-extrabold rounded-xl transition-all ${
                    mode === 'login'
                      ? 'bg-white text-emerald-900 shadow-2xs font-bold'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {t.loginBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className={`flex-1 py-2 text-xs font-extrabold rounded-xl transition-all ${
                    mode === 'register'
                      ? 'bg-white text-emerald-900 shadow-2xs font-bold'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {t.registerBtn}
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 pt-1">
                {mode === 'register' && (
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      {t.fullName}
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ex: Amina Mansour"
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    {t.emailOrPhone}
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="citoyen@khatwa.tn"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                  </div>
                </div>

                {mode === 'register' && (
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      {t.cityLocation}
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                      >
                        <option value="Tunis">Tunis (تونس)</option>
                        <option value="Sfax">Sfax (صفاقس)</option>
                        <option value="Sousse">Sousse (سوسة)</option>
                        <option value="Kairouan">Kairouan (القيروان)</option>
                        <option value="Nabeul">Nabeul (نابل)</option>
                        <option value="Bizerte">Bizerte (بنزرت)</option>
                        <option value="Djerba">Djerba (جربة)</option>
                        <option value="Gabès">Gabès (قابس)</option>
                        <option value="Gafsa">Gafsa (قفصة)</option>
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    {t.password}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Remember Me Tickable Box */}
                <div
                  onClick={() => setRememberMe(!rememberMe)}
                  className="flex items-center gap-2 cursor-pointer pt-1 select-none group"
                >
                  <div className="text-emerald-700">
                    {rememberMe ? (
                      <CheckSquare className="w-4 h-4 fill-emerald-100" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" />
                    )}
                  </div>
                  <span className="text-xs font-semibold text-slate-700 group-hover:text-slate-900">
                    {t.rememberMe}
                  </span>
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-extrabold text-xs shadow-md flex items-center justify-center gap-2 transition-all"
                  >
                    <span>{mode === 'login' ? t.loginBtn : t.registerBtn}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </form>

              {/* Switch Mode Subtext */}
              <div className="text-center pt-1 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  className="text-xs font-semibold text-emerald-800 hover:text-emerald-900 hover:underline"
                >
                  {mode === 'login' ? t.noAccountYet : t.alreadyHaveAccount}
                </button>
              </div>

              {/* Quick Demo Login Preset */}
              <div className="pt-2">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center mb-2">
                  ⚡ {t.quickDemoUser}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('Amina Mansour', 'Tunis', 240)}
                    className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-left text-[11px] font-bold transition-colors"
                  >
                    🌱 Amina M. (Tunis)
                    <span className="block text-[9px] font-normal text-emerald-700">240 pts</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('Youssef Ben Ali', 'Sfax', 420)}
                    className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-left text-[11px] font-bold transition-colors"
                  >
                    🏺 Youssef B. (Sfax)
                    <span className="block text-[9px] font-normal text-amber-700">420 pts</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
