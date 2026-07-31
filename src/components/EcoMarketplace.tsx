import React, { useState } from 'react';
import { Product, Language } from '../types';
import { translations } from '../data/translations';
import { ShoppingBag, Sun, Home, Package, Sparkles, Check, Star, ShieldCheck, Info } from 'lucide-react';

interface EcoMarketplaceProps {
  products: Product[];
  lang: Language;
  onAddToCart: (product: Product) => void;
}

export const EcoMarketplace: React.FC<EcoMarketplaceProps> = ({
  products,
  lang,
  onAddToCart,
}) => {
  const t = translations[lang];
  const [selectedCat, setSelectedCat] = useState<'all' | 'solar' | 'construction' | 'artisanal'>('all');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const filteredProducts = products.filter(
    (p) => selectedCat === 'all' || p.category === selectedCat
  );

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white p-6 shadow-xl border border-emerald-700/40">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-semibold mb-3 border border-emerald-400/30">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{t.tabMarket}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              {lang === 'fr'
                ? 'Éco-Marketplace & Solutions Solaires'
                : 'السوق البيئي وحلول الطاقة الشمسية'}
            </h1>
            <p className="mt-2 text-sm text-emerald-100 leading-relaxed opacity-95">
              {lang === 'fr'
                ? 'Achetez des panneaux solaires, matériaux bioclimatiques et produits artisanaux. Économisez de l\'argent et gagnez des Éco-Points bonus convertible en sorties culturelles !'
                : 'اشترِ لوحات الطاقة الشمسية، مواد البناء البيئية والمنتجات الحرفية. ووفر المال واكسب نقاطاً بيئية مجانية!'}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20 shrink-0 text-xs space-y-1.5 max-w-xs">
            <div className="flex items-center gap-1.5 text-amber-300 font-bold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{lang === 'fr' ? 'Transparence & Impact' : 'شفافية وأثر بيئي'}</span>
            </div>
            <p className="text-[11px] text-slate-200 leading-tight">
              {t.affiliateNote}
            </p>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {[
          { id: 'all', label: t.catAll, icon: <Package className="w-4 h-4" /> },
          { id: 'solar', label: t.catEnergy, icon: <Sun className="w-4 h-4 text-amber-500" /> },
          { id: 'construction', label: t.catConstruction, icon: <Home className="w-4 h-4 text-amber-700" /> },
          { id: 'artisanal', label: t.catCrafts, icon: <Package className="w-4 h-4 text-emerald-600" /> },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCat(cat.id as any)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCat === cat.id
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {cat.icon}
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((prod) => (
          <div
            key={prod.id}
            className="bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Product Image & Bonus Tag */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={prod.image}
                  alt={prod.name[lang]}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Bonus Points Banner */}
                <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
                  <span>+{prod.bonusPoints} {t.ecoPoints} {lang === 'fr' ? 'offerts' : 'هدية'}</span>
                </div>

                {/* Category Badge */}
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md text-white text-[10px] px-2.5 py-0.5 rounded-md font-medium">
                  {prod.artisanOrBrand[lang]}
                </div>
              </div>

              {/* Details */}
              <div className="p-4">
                <div className="flex items-center justify-between text-xs text-amber-500 font-semibold mb-1">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{prod.rating}</span>
                    <span className="text-slate-400 font-normal">({prod.reviewsCount})</span>
                  </div>
                  {prod.commissionPercent && (
                    <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                      {lang === 'fr' ? `Com. soutien: ${prod.commissionPercent}%` : `عمولة دعم: ${prod.commissionPercent}%`}
                    </span>
                  )}
                </div>

                <h3 className="font-extrabold text-slate-900 text-base leading-snug">
                  {prod.name[lang]}
                </h3>

                <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                  {prod.description[lang]}
                </p>

                <div className="mt-3 p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-[11px] text-emerald-900 font-medium">
                  <span className="font-bold">🌿 {lang === 'fr' ? 'Bénéfice Éco:' : 'الفائدة البيئية:'} </span>
                  {prod.ecoBenefits[lang]}
                </div>
              </div>
            </div>

            {/* Price & Add to Cart Action */}
            <div className="p-4 pt-0 border-t border-slate-100 mt-2 flex items-center justify-between gap-2 pt-3">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-medium">Prix</span>
                <span className="text-lg font-black text-slate-900">{prod.priceTND} <span className="text-xs font-bold text-slate-600">TND</span></span>
              </div>

              <button
                onClick={() => handleAdd(prod)}
                id={`add-cart-btn-${prod.id}`}
                className={`py-2.5 px-4 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs ${
                  addedIds[prod.id]
                    ? 'bg-emerald-800 text-white'
                    : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                }`}
              >
                {addedIds[prod.id] ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Ajouté !</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>{t.addToCart}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
