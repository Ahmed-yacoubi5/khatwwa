import React, { useState } from 'react';
import { AncestralPractice, CategoryKey, Language } from '../types';
import { translations } from '../data/translations';
import { Search, Sparkles, MapPin, Droplets, CheckCircle2, BookOpen, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AncestralPracticesProps {
  practices: AncestralPractice[];
  lang: Language;
  onOpenProofModal: (practice: AncestralPractice) => void;
}

export const AncestralPractices: React.FC<AncestralPracticesProps> = ({
  practices,
  lang,
  onOpenProofModal,
}) => {
  const t = translations[lang];
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPractice, setSelectedPractice] = useState<AncestralPractice | null>(null);

  const categories: Array<{ id: CategoryKey | 'all'; label: string }> = [
    { id: 'all', label: t.catAll },
    { id: 'water', label: t.catWater },
    { id: 'habitat', label: t.catHabitat },
    { id: 'agriculture', label: t.catAgriculture },
    { id: 'crafts', label: t.catCrafts },
  ];

  const filteredPractices = practices.filter((p) => {
    const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
    const titleText = `${p.title[lang]} ${p.arabicTerm || ''} ${p.summary[lang]}`.toLowerCase();
    const matchesSearch = titleText.includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-5 pb-24">
      {/* Hero Banner with Tunisian Ancestral Knowledge Identity */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-amber-900 text-white p-5 sm:p-6 shadow-xl border border-emerald-700/50">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold mb-2.5 border border-amber-400/30">
              <Leaf className="w-3.5 h-3.5" />
              <span>{t.tabSavoirs}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              {lang === 'fr'
                ? 'Savoirs Ancestraux & Adaptation Climatique'
                : 'المعارف التونسية الأجدادية وللتأقلم المناخي'}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-emerald-100 leading-relaxed opacity-95">
              {lang === 'fr'
                ? 'Redécouvrez les gestes écologiques de nos ancêtres tunisiens (Majel, Jarra, Tobia, Saboun Akhdar). Appliquez-les aujourd\'hui et gagnez des points pour vos sorties culturelles !'
                : 'استرجع الممارسات البيئية لأجدادنا (المجل، الجرة، الطبية، الصابون الأخضر). طبقها اليوم واكسب نقاطاً لتذاكر المهرجانات والمتاحف!'}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-white/20 shrink-0 text-center w-full md:w-auto">
            <span className="text-xl sm:text-2xl font-black text-amber-300 block">
              +50 à +150
            </span>
            <span className="text-xs text-white/90 font-medium">
              {t.ecoPoints} / {lang === 'fr' ? 'actions validées' : 'ممارسة مؤكدة'}
            </span>
          </div>
        </div>
      </div>

      {/* Search & Category Filter bar */}
      <div className="flex flex-col gap-2.5">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200/90 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-xs transition-all"
          />
        </div>

        {/* Categories horizontal scroll with snap */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar snap-x snap-mandatory">
          {categories.map((cat) => (
            <motion.button
              whileTap={{ scale: 0.94 }}
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`snap-start px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-2xs ${
                selectedCategory === cat.id
                  ? 'bg-emerald-700 text-white shadow-xs font-bold'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Grid of Practices */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredPractices.map((practice) => (
          <motion.div
            whileHover={{ y: -2 }}
            key={practice.id}
            className="group bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Image Header with Points Badge */}
              <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                <img
                  src={practice.image}
                  alt={practice.title[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Points Tag */}
                <div className="absolute top-3 right-3 bg-amber-500 text-slate-950 font-extrabold text-xs px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
                  <span>+{practice.points} {t.ecoPoints}</span>
                </div>

                {/* Region Badge */}
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-[11px] px-2.5 py-0.5 rounded-md flex items-center gap-1 font-medium">
                  <MapPin className="w-3 h-3 text-amber-400" />
                  <span>{practice.region[lang]}</span>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-4">
                {practice.arabicTerm && (
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100 inline-block mb-1 font-arabic">
                    {practice.arabicTerm}
                  </span>
                )}
                <h3 className="font-extrabold text-slate-900 text-base leading-snug group-hover:text-emerald-800 transition-colors">
                  {practice.title[lang]}
                </h3>

                <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                  {practice.summary[lang]}
                </p>

                <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-500 border-t border-slate-100 pt-2.5">
                  <span className="flex items-center gap-1 text-emerald-700 font-medium">
                    <Droplets className="w-3.5 h-3.5 text-emerald-600" />
                    -{practice.co2SavedKg} {t.co2Saved}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="capitalize">
                    {lang === 'fr' ? `Niveau: ${practice.difficulty}` : `المستوى: ${practice.difficulty}`}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="p-4 pt-0 flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedPractice(practice)}
                id={`practice-detail-btn-${practice.id}`}
                className="flex-1 py-2.5 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-700 font-bold text-xs flex items-center justify-center gap-1 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                <span>{t.viewDetails}</span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => onOpenProofModal(practice)}
                id={`practice-apply-btn-${practice.id}`}
                className="flex-1 py-2.5 px-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold text-xs flex items-center justify-center gap-1 shadow-xs transition-all"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{t.applyAction}</span>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail Modal / Bottom Sheet */}
      <AnimatePresence>
        {selectedPractice && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
              className="bg-white rounded-t-[32px] sm:rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 shadow-2xl border border-slate-100 relative"
            >
              {/* Mobile Drag Handle */}
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-3 sm:hidden" />

              <button
                onClick={() => setSelectedPractice(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-sm z-10"
              >
                ✕
              </button>

              <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden mb-4">
                <img
                  src={selectedPractice.image}
                  alt={selectedPractice.title[lang]}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-emerald-800/90 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-bold">
                  +{selectedPractice.points} {t.ecoPoints}
                </div>
              </div>

              <h2 className="text-xl font-extrabold text-slate-900 leading-snug">
                {selectedPractice.title[lang]}
              </h2>
              <p className="text-xs text-emerald-800 font-semibold mt-1">
                📍 {selectedPractice.region[lang]}
              </p>

              <div className="mt-4 text-xs text-slate-700 leading-relaxed space-y-3">
                <p className="bg-emerald-50 p-3 rounded-2xl border border-emerald-100 text-emerald-950 font-medium">
                  {selectedPractice.description[lang]}
                </p>

                <h4 className="font-bold text-slate-900 text-sm mt-3">
                  {lang === 'fr' ? 'Étapes simples d\'application :' : 'خطوات التطبيق البسيطة:'}
                </h4>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-600 pl-1">
                  {selectedPractice.steps[lang].map((step, idx) => (
                    <li key={idx} className="leading-relaxed">{step}</li>
                  ))}
                </ol>

                <div className="p-3 bg-amber-50 rounded-2xl border border-amber-200/80 mt-3 text-amber-900">
                  <span className="font-bold block text-xs">
                    🌍 {lang === 'fr' ? 'Impact sur la résilience climatique :' : 'الأثر على الصمود المناخي:'}
                  </span>
                  <p className="text-[11px] mt-0.5">{selectedPractice.climateImpact[lang]}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => setSelectedPractice(null)}
                  className="px-4 py-2.5 rounded-xl text-slate-600 text-xs font-semibold hover:bg-slate-100"
                >
                  Fermer
                </button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    const pr = selectedPractice;
                    setSelectedPractice(null);
                    onOpenProofModal(pr);
                  }}
                  className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.declareProof}</span>
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

