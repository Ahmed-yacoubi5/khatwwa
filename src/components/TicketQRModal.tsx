import React from 'react';
import { CulturalReward, Language, RedeemedTicket, UserProfile } from '../types';
import { translations } from '../data/translations';
import { Ticket, Calendar, MapPin, Download, CheckCircle2, QrCode } from 'lucide-react';
import { KhatwaLogo } from './KhatwaLogo';

interface TicketQRModalProps {
  redeemedTicket: RedeemedTicket;
  user: UserProfile;
  lang: Language;
  onClose: () => void;
}

export const TicketQRModal: React.FC<TicketQRModalProps> = ({
  redeemedTicket,
  user,
  lang,
  onClose,
}) => {
  const t = translations[lang];
  const reward = redeemedTicket.reward;
  const [downloaded, setDownloaded] = React.useState(false);

  const handleDownload = () => {
    setDownloaded(true);
    setTimeout(() => {
      setDownloaded(false);
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm"
        >
          ✕
        </button>

        <div className="text-center space-y-1 mb-4">
          <span className="inline-block p-2 rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="w-8 h-8" />
          </span>
          <h3 className="text-lg font-black text-slate-900">
            {t.ticketRedeemedTitle}
          </h3>
          <p className="text-xs text-slate-500">{t.presentAtEntrance}</p>
        </div>

        {/* Realistic Ticket Pass */}
        <div className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-5 shadow-xl border border-slate-700 relative overflow-hidden">
          {/* Top Brand Tag */}
          <div className="flex items-center justify-between border-b border-slate-700/80 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <KhatwaLogo size={24} className="rounded-md" />
              <span className="font-bold text-sm text-emerald-400 font-kufi">خطوة</span>
            </div>
            <span className="text-[10px] font-mono text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
              PASS #{redeemedTicket.ticketCode}
            </span>
          </div>

          {/* Event Title */}
          <h4 className="font-black text-base leading-snug text-amber-200">
            {reward.title[lang]}
          </h4>

          <div className="mt-3 space-y-1.5 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{reward.location[lang]}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{reward.date[lang]}</span>
            </div>
          </div>

          {/* Holder Name */}
          <div className="mt-4 pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs">
            <div>
              <span className="text-[10px] text-slate-400 uppercase block">Bénéficiaire</span>
              <span className="font-bold text-white">{user.name}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 uppercase block">Avantage</span>
              <span className="font-bold text-emerald-400">
                {reward.discountPercentage === 100 ? 'GRATUIT 100%' : `-${reward.discountPercentage}%`}
              </span>
            </div>
          </div>

          {/* QR Code Simulation */}
          <div className="mt-4 pt-4 border-t border-dashed border-slate-700/80 text-center flex flex-col items-center">
            <div className="bg-white p-3 rounded-xl shadow-md inline-block">
              {/* Simulated QR Pattern using SVG */}
              <svg className="w-32 h-32" viewBox="0 0 100 100">
                <rect width="100" height="100" fill="#ffffff" />
                {/* Outer positioning blocks */}
                <rect x="5" y="5" width="25" height="25" fill="#0f172a" />
                <rect x="9" y="9" width="17" height="17" fill="#ffffff" />
                <rect x="13" y="13" width="9" height="9" fill="#0f172a" />

                <rect x="70" y="5" width="25" height="25" fill="#0f172a" />
                <rect x="74" y="9" width="17" height="17" fill="#ffffff" />
                <rect x="78" y="13" width="9" height="9" fill="#0f172a" />

                <rect x="5" y="70" width="25" height="25" fill="#0f172a" />
                <rect x="9" y="74" width="17" height="17" fill="#ffffff" />
                <rect x="13" y="78" width="9" height="9" fill="#0f172a" />

                {/* Random QR code pixels for realistic look */}
                <rect x="35" y="10" width="6" height="6" fill="#0f172a" />
                <rect x="45" y="10" width="12" height="6" fill="#0f172a" />
                <rect x="35" y="25" width="8" height="8" fill="#0f172a" />
                <rect x="50" y="22" width="6" height="12" fill="#0f172a" />

                <rect x="10" y="40" width="10" height="8" fill="#0f172a" />
                <rect x="25" y="45" width="15" height="6" fill="#0f172a" />
                <rect x="45" y="40" width="10" height="10" fill="#0f172a" />
                <rect x="60" y="38" width="15" height="8" fill="#0f172a" />
                <rect x="80" y="42" width="12" height="12" fill="#0f172a" />

                <rect x="38" y="60" width="12" height="8" fill="#0f172a" />
                <rect x="55" y="58" width="14" height="10" fill="#0f172a" />
                <rect x="75" y="65" width="15" height="8" fill="#0f172a" />

                <rect x="35" y="78" width="18" height="8" fill="#0f172a" />
                <rect x="60" y="80" width="12" height="12" fill="#0f172a" />
                <rect x="78" y="82" width="10" height="8" fill="#0f172a" />
              </svg>
            </div>
            <span className="text-[10px] font-mono text-slate-400 mt-2">
              CODE : {redeemedTicket.qrCodeSeed}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2">
          {downloaded && (
            <div className="p-2 bg-emerald-100 text-emerald-800 text-xs font-bold text-center rounded-xl">
              ✓ {lang === 'fr' ? 'Pass enregistré !' : 'تم حفظ التذكرة!'}
            </div>
          )}
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
            >
              <Download className="w-4 h-4" />
              <span>{t.downloadTicket}</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
