import React, { useState } from 'react';
import { Workshop, Language } from '../types';
import { translations } from '../data/translations';
import { GraduationCap, Calendar, Clock, MapPin, Sparkles, CheckCircle2, UserCheck, Shield } from 'lucide-react';

interface WorkshopsViewProps {
  workshops: Workshop[];
  lang: Language;
  onBookWorkshop: (workshop: Workshop, city: string) => void;
}

export const WorkshopsView: React.FC<WorkshopsViewProps> = ({
  workshops,
  lang,
  onBookWorkshop,
}) => {
  const t = translations[lang];
  const [selectedWorkshop, setSelectedWorkshop] = useState<Workshop | null>(null);
  const [bookedSuccessId, setBookedSuccessId] = useState<string | null>(null);

  const handleBooking = (ws: Workshop) => {
    onBookWorkshop(ws, ws.city[lang]);
    setBookedSuccessId(ws.id);
    setTimeout(() => {
      setBookedSuccessId(null);
      setSelectedWorkshop(null);
    }, 2000);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 text-white p-6 shadow-xl border border-indigo-700/40">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-400/20 text-indigo-300 text-xs font-semibold mb-3 border border-indigo-400/30">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{t.tabWorkshops}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              {lang === 'fr'
                ? 'Ateliers Pratiques & Formations Éco-Responsables'
                : 'ورشات عمل وتدريبات تطبيقية للمنتجات البيئية'}
            </h1>
            <p className="mt-2 text-sm text-indigo-100 leading-relaxed opacity-95">
              {t.workshopSubtext}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20 shrink-0 text-center">
            <span className="text-2xl font-black text-amber-300 block">
              🎓 Certificat + Points
            </span>
            <span className="text-xs text-white/90 font-medium">
              {lang === 'fr' ? 'Formation 100% Pratique' : 'تدريب تطبيقي 100%'}
            </span>
          </div>
        </div>
      </div>

      {/* Workshop Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {workshops.map((ws) => (
          <div
            key={ws.id}
            className="bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Image & Badges */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={ws.image}
                  alt={ws.title[lang]}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
                  <span>+{ws.bonusPoints} {t.ecoPoints}</span>
                </div>

                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-[11px] px-2.5 py-1 rounded-md font-medium flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-amber-400" />
                  <span>{ws.city[lang]}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center gap-2 text-xs text-indigo-800 font-bold mb-1">
                  <UserCheck className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{ws.instructor[lang]}</span>
                </div>

                <h3 className="font-extrabold text-slate-900 text-base leading-snug">
                  {ws.title[lang]}
                </h3>

                <div className="mt-2.5 flex items-center gap-4 text-xs text-slate-600">
                  <span className="flex items-center gap-1 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                    {ws.date}
                  </span>
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5 text-indigo-600" />
                    {ws.durationHours}h
                  </span>
                </div>

                <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                  {ws.description[lang]}
                </p>

                <div className="mt-3 p-2.5 rounded-xl bg-indigo-50 border border-indigo-100 text-[11px] text-indigo-950 font-medium">
                  <span className="font-bold">🎯 {t.outcome}: </span>
                  {ws.learningOutcome[lang]}
                </div>
              </div>
            </div>

            {/* Price & Book Footer */}
            <div className="p-4 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between gap-2 pt-3">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-medium">Frais</span>
                <span className="text-lg font-black text-slate-900">{ws.priceTND} <span className="text-xs font-bold text-slate-600">TND</span></span>
              </div>

              <button
                onClick={() => setSelectedWorkshop(ws)}
                id={`book-ws-btn-${ws.id}`}
                className="py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs"
              >
                <GraduationCap className="w-4 h-4" />
                <span>{t.bookSeat}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Confirmation Modal */}
      {selectedWorkshop && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setSelectedWorkshop(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm"
            >
              ✕
            </button>

            {bookedSuccessId === selectedWorkshop.id ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-black text-slate-900">
                  {lang === 'fr' ? 'Réservation Confirmée !' : 'تم تأكيد الحجز بنجاح!'}
                </h3>
                <p className="text-xs text-slate-600">
                  {lang === 'fr'
                    ? `Vous avez gagné +${selectedWorkshop.bonusPoints} Éco-Points. Vous recevrez le pass SMS de confirmation.`
                    : `لقد كسبت +${selectedWorkshop.bonusPoints} نقطة بيئية. ستصلك رسالة تأكيد.`}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs">
                  <GraduationCap className="w-4 h-4" />
                  <span>{lang === 'fr' ? 'Confirmation de la formation' : 'تأكيد التسجيل في الدورة'}</span>
                </div>

                <h3 className="text-lg font-black text-slate-900 leading-snug">
                  {selectedWorkshop.title[lang]}
                </h3>

                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs space-y-2 text-slate-700">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Formateur:</span>
                    <span className="font-semibold">{selectedWorkshop.instructor[lang]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Ville:</span>
                    <span className="font-semibold">{selectedWorkshop.city[lang]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Date:</span>
                    <span className="font-semibold">{selectedWorkshop.date}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 font-bold text-slate-900">
                    <span>Total:</span>
                    <span className="text-emerald-700">{selectedWorkshop.priceTND} TND</span>
                  </div>
                  <div className="flex justify-between font-bold text-amber-800 bg-amber-50 p-2 rounded-xl border border-amber-200">
                    <span>{t.bonusPointsGained}:</span>
                    <span>+{selectedWorkshop.bonusPoints} pts</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    onClick={() => setSelectedWorkshop(null)}
                    className="px-4 py-2 rounded-xl text-slate-600 text-xs font-semibold hover:bg-slate-100"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={() => handleBooking(selectedWorkshop)}
                    id="confirm-booking-btn"
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md"
                  >
                    {t.checkoutBtn}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
