import React, { useState } from 'react';
import { CulturalReward, Language, UserProfile } from '../types';
import { translations } from '../data/translations';
import { Ticket, Calendar, MapPin, Sparkles, AlertCircle, ArrowRight, CheckCircle } from 'lucide-react';

interface CulturalRewardsProps {
  rewards: CulturalReward[];
  user: UserProfile;
  lang: Language;
  onRedeemReward: (reward: CulturalReward) => void;
}

export const CulturalRewards: React.FC<CulturalRewardsProps> = ({
  rewards,
  user,
  lang,
  onRedeemReward,
}) => {
  const t = translations[lang];
  const [filterType, setFilterType] = useState<'all' | 'theatre' | 'festival' | 'museum'>('all');

  const filteredRewards = rewards.filter(
    (r) => filterType === 'all' || r.type === filterType || (filterType === 'museum' && r.type === 'heritage')
  );

  return (
    <div className="space-y-6 pb-24">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-800 via-amber-700 to-red-900 text-white p-6 shadow-xl border border-amber-600/40">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 text-xs font-semibold mb-3 border border-amber-400/30">
              <Ticket className="w-3.5 h-3.5" />
              <span>{t.tabCulture}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              {lang === 'fr'
                ? 'Convertissez vos Éco-Points en Billets Culturels'
                : 'حوّل نقاطك البيئية إلى تذاكر للمهرجانات والمتاحف'}
            </h1>
            <p className="mt-2 text-sm text-amber-100 leading-relaxed opacity-95">
              {lang === 'fr'
                ? 'Accédez gratuitement ou à tarif très réduit aux plus grands événements de Tunisie (Théâtre Municipal, Carthage, Bardo, El Jem, Hammamet).'
                : 'احصل على تذاكر مجانية أو مخفضة لأعرق الفعاليات الثقافية التونسية مقابل خطوتك البيئية.'}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shrink-0 text-center min-w-[140px]">
            <span className="text-[11px] text-amber-200 uppercase font-semibold block">
              {t.myBalance}
            </span>
            <span className="text-2xl font-black text-amber-300 block my-0.5">
              ⭐ {user.pointsBalance}
            </span>
            <span className="text-[10px] text-white/80">{t.ecoPoints}</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'all', label: t.catAll },
          { id: 'theatre', label: lang === 'fr' ? 'Théâtre' : 'مسرح' },
          { id: 'festival', label: lang === 'fr' ? 'Festivals' : 'مهرجانات' },
          { id: 'museum', label: lang === 'fr' ? 'Musées & Patrimoine' : 'متاحف وتراث' },
        ].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilterType(f.id as any)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              filterType === f.id
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Rewards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRewards.map((reward) => {
          const hasEnoughPoints = user.pointsBalance >= reward.pointsRequired;
          const pointsShortage = reward.pointsRequired - user.pointsBalance;

          return (
            <div
              key={reward.id}
              className="bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Image Banner */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <img
                    src={reward.image}
                    alt={reward.title[lang]}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  {/* Discount Badge */}
                  <div className="absolute top-3 left-3 bg-red-600 text-white font-extrabold text-xs px-3 py-1 rounded-full shadow-md">
                    {reward.discountPercentage === 100
                      ? t.freeTicket
                      : `-${reward.discountPercentage}% ${t.discount}`}
                  </div>

                  {/* Points cost pill */}
                  <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
                    <span>{reward.pointsRequired} {t.ecoPoints}</span>
                  </div>

                  {/* Location Tag */}
                  <div className="absolute bottom-3 left-3 right-3 text-white text-xs font-semibold drop-shadow-md flex items-center gap-1 truncate">
                    <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="truncate">{reward.location[lang]}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-extrabold text-slate-900 text-base leading-snug">
                    {reward.title[lang]}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-slate-600 mt-2">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{reward.date[lang]}</span>
                  </div>

                  <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                    {reward.description[lang]}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-xs pt-2.5 border-t border-slate-100">
                    <span className="text-slate-500">
                      {lang === 'fr' ? 'Prix normal:' : 'السعر الأصلي:'}{' '}
                      <span className="line-through font-semibold text-slate-700">
                        {reward.originalPriceTND} TND
                      </span>
                    </span>
                    <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                      {reward.seatsRemaining} {t.remainingSeats}
                    </span>
                  </div>
                </div>
              </div>

              {/* Redeem Button Footer */}
              <div className="p-4 pt-0">
                {hasEnoughPoints ? (
                  <button
                    onClick={() => onRedeemReward(reward)}
                    id={`redeem-btn-${reward.id}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-red-600 hover:from-amber-600 hover:to-red-700 text-slate-950 font-black text-xs shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-98"
                  >
                    <Sparkles className="w-4 h-4 fill-slate-950" />
                    <span>{t.convertNow}</span>
                  </button>
                ) : (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center gap-1.5 text-[11px] text-amber-900 font-medium">
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>
                        {lang === 'fr'
                          ? `Encore ${pointsShortage} pts nécessaires`
                          : `تحتاج إلى ${pointsShortage} نقطة إضافية`}
                      </span>
                    </div>
                    <span className="text-[10px] text-emerald-700 font-bold underline">
                      {lang === 'fr' ? 'Gagner des pts' : 'اكسب نقاط'}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
