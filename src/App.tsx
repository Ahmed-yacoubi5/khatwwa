import React, { useState, useEffect } from 'react';
import { Language, UserProfile, AncestralPractice, CulturalReward, Product, Workshop, CartItem, RedeemedTicket } from './types';
import { initialUserProfile, ancestralPractices, culturalRewards, marketplaceProducts, workshopsList, communityPosts } from './data/mockData';
import { Header } from './components/Header';
import { Navbar, TabType } from './components/Navbar';
import { AncestralPractices } from './components/AncestralPractices';
import { CulturalRewards } from './components/CulturalRewards';
import { EcoMarketplace } from './components/EcoMarketplace';
import { WorkshopsView } from './components/WorkshopsView';
import { CommunityView } from './components/CommunityView';
import { ProofModal } from './components/ProofModal';
import { TicketQRModal } from './components/TicketQRModal';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const AUTH_STORAGE_KEY = 'khatwa_user_auth_session';

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [activeTab, setActiveTab] = useState<TabType>('savoirs');
  const [user, setUser] = useState<UserProfile>(initialUserProfile);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileFrame, setIsMobileFrame] = useState(false);

  // Restore remember-me session on app startup
  useEffect(() => {
    try {
      const savedSession = localStorage.getItem(AUTH_STORAGE_KEY);
      if (savedSession) {
        const parsed = JSON.parse(savedSession);
        if (parsed && parsed.user && parsed.rememberMe) {
          setUser((prev) => ({ ...prev, ...parsed.user }));
          setIsLoggedIn(true);
        }
      }
    } catch (e) {
      console.error('Failed to load saved session', e);
    }
  }, []);

  // Modals state
  const [proofPractice, setProofPractice] = useState<AncestralPractice | null>(null);
  const [redeemedTicket, setRedeemedTicket] = useState<RedeemedTicket | null>(null);

  // Toast banner
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'fr' ? 'ar' : 'fr'));
  };

  const handleLoginSuccess = (userData: Partial<UserProfile>, rememberMe: boolean) => {
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    setIsLoggedIn(true);

    if (rememberMe) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ user: updatedUser, rememberMe: true }));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }

    showToast(
      lang === 'fr'
        ? `🎉 Bienvenue, ${updatedUser.name} ! ${rememberMe ? '(Session enregistrée)' : ''}`
        : `🎉 مرحباً بك، ${updatedUser.name}! ${rememberMe ? '(تم حفظ الجلسة)' : ''}`
    );
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem(AUTH_STORAGE_KEY);
    setIsAuthOpen(false);
    showToast(
      lang === 'fr'
        ? 'Vous vous êtes déconnecté avec succès.'
        : 'تم تسجيل الخروج بنجاح.'
    );
  };

  // Proof submission handler
  const handleProofSubmit = (pointsEarned: number, co2SavedKg: number) => {
    setUser((prev) => ({
      ...prev,
      pointsBalance: prev.pointsBalance + pointsEarned,
      totalPointsEarned: prev.totalPointsEarned + pointsEarned,
      co2SavedKg: prev.co2SavedKg + co2SavedKg,
      completedActionsCount: prev.completedActionsCount + 1,
    }));

    showToast(
      lang === 'fr'
        ? `🎉 Actions validées ! +${pointsEarned} Éco-Points crédités !`
        : `🎉 تم تأكيد الممارسة! +${pointsEarned} نقطة بيئية تم حسابها!`
    );
  };

  // Cultural reward redemption handler
  const handleRedeemReward = (reward: CulturalReward) => {
    if (user.pointsBalance < reward.pointsRequired) return;

    setUser((prev) => ({
      ...prev,
      pointsBalance: prev.pointsBalance - reward.pointsRequired,
      redeemedTicketsCount: prev.redeemedTicketsCount + 1,
    }));

    const ticket: RedeemedTicket = {
      id: `ticket-${Date.now()}`,
      reward,
      qrCodeSeed: `KHATWA-${Math.floor(100000 + Math.random() * 900000)}`,
      redeemedAt: new Date().toISOString(),
      ticketCode: `${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'valid',
    };

    setRedeemedTicket(ticket);
    showToast(
      lang === 'fr'
        ? `🎟️ Pass Billet ${reward.title[lang]} généré avec succès !`
        : `🎟️ تم إصدار التذكرة الثقافية بنجاح!`
    );
  };

  // Cart operations
  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { id: `cart-${Date.now()}`, type: 'product', item: product, quantity: 1 }];
    });
    showToast(
      lang === 'fr'
        ? `🛒 ${product.name[lang]} ajouté au panier !`
        : `🛒 تم إضافة ${product.name[lang]} إلى السلة!`
    );
  };

  const handleBookWorkshop = (workshop: Workshop) => {
    setUser((prev) => ({
      ...prev,
      pointsBalance: prev.pointsBalance + workshop.bonusPoints,
      totalPointsEarned: prev.totalPointsEarned + workshop.bonusPoints,
    }));
    showToast(
      lang === 'fr'
        ? `🎓 Inscription réussie ! +${workshop.bonusPoints} points crédités !`
        : `🎓 تم التسجيل في الدورة! +${workshop.bonusPoints} نقطة هدايا!`
    );
  };

  const handleCheckoutCart = () => {
    const bonusPointsEarned = cart.reduce((acc, item) => acc + item.item.bonusPoints * item.quantity, 0);

    setUser((prev) => ({
      ...prev,
      pointsBalance: prev.pointsBalance + bonusPointsEarned,
      totalPointsEarned: prev.totalPointsEarned + bonusPointsEarned,
    }));

    setCart([]);
    setIsCartOpen(false);
    showToast(
      lang === 'fr'
        ? `✅ Commande confirmée ! +${bonusPointsEarned} Éco-Points gagnés !`
        : `✅ تم تأكيد الطلب! +${bonusPointsEarned} نقطة بيئية كسبتها!`
    );
  };

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-100/90 text-slate-800 font-sans selection:bg-emerald-200 selection:text-emerald-900 pb-20"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="fixed top-14 left-1/2 -translate-x-1/2 z-50 bg-slate-900/95 backdrop-blur-md text-white font-extrabold text-xs px-5 py-3 rounded-2xl shadow-2xl border border-emerald-500/50 flex items-center gap-2 max-w-[90vw]"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin shrink-0" />
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container - Mobile Frame Option */}
      <div className={`mx-auto transition-all duration-300 ${isMobileFrame ? 'max-w-md my-4 rounded-[40px] border-[8px] border-slate-900 shadow-2xl bg-slate-50 overflow-hidden relative min-h-[85vh]' : 'w-full'}`}>
        {/* Top Header */}
        <Header
          lang={lang}
          onToggleLang={handleToggleLang}
          user={user}
          cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
          onOpenCart={() => setIsCartOpen(true)}
          isMobileFrame={isMobileFrame}
          onToggleFrame={() => setIsMobileFrame(!isMobileFrame)}
        />

        {/* Dynamic Tab Content with Fluid Motion Transitions */}
        <main className="px-3 sm:px-4 py-4 max-w-5xl mx-auto min-h-[80vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'savoirs' && (
                <AncestralPractices
                  practices={ancestralPractices}
                  lang={lang}
                  onOpenProofModal={(practice) => {
                    if (!isLoggedIn) {
                      setIsAuthOpen(true);
                      showToast(
                        lang === 'fr'
                          ? '🔒 Veuillez vous connecter pour valider une action et cumuler vos points !'
                          : '🔒 يرجى تسجيل الدخول أولاً لتأكيد الممارسة وكسب النقاط!'
                      );
                    } else {
                      setProofPractice(practice);
                    }
                  }}
                />
              )}

              {activeTab === 'culture' && (
                <CulturalRewards
                  rewards={culturalRewards}
                  user={user}
                  lang={lang}
                  onRedeemReward={handleRedeemReward}
                />
              )}

              {activeTab === 'market' && (
                <EcoMarketplace
                  products={marketplaceProducts}
                  lang={lang}
                  onAddToCart={handleAddToCart}
                />
              )}

              {activeTab === 'workshops' && (
                <WorkshopsView
                  workshops={workshopsList}
                  lang={lang}
                  onBookWorkshop={handleBookWorkshop}
                />
              )}

              {activeTab === 'community' && (
                <CommunityView
                  posts={communityPosts}
                  user={user}
                  lang={lang}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Floating Navigation Dock */}
        <Navbar
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          lang={lang}
          isLoggedIn={isLoggedIn}
          onOpenAuth={() => setIsAuthOpen(true)}
          user={user}
        />
      </div>

      {/* Modals & Drawers */}
      {proofPractice && (
        <ProofModal
          practice={proofPractice}
          lang={lang}
          onClose={() => setProofPractice(null)}
          onSubmitProof={handleProofSubmit}
        />
      )}

      {redeemedTicket && (
        <TicketQRModal
          redeemedTicket={redeemedTicket}
          user={user}
          lang={lang}
          onClose={() => setRedeemedTicket(null)}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        lang={lang}
        onRemoveItem={(id) => setCart((prev) => prev.filter((i) => i.id !== id))}
        onCheckout={handleCheckoutCart}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        lang={lang}
        user={user}
        isLoggedIn={isLoggedIn}
        onLoginSuccess={handleLoginSuccess}
        onLogout={handleLogout}
      />
    </div>
  );
}

