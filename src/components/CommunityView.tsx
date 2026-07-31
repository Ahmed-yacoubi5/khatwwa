import React, { useState } from 'react';
import { CommunityPost, Language, UserProfile } from '../types';
import { translations } from '../data/translations';
import { MapPin, Heart, MessageSquare, Sparkles, Trophy, CheckCircle, Shield, Droplets } from 'lucide-react';

interface CommunityViewProps {
  posts: CommunityPost[];
  user: UserProfile;
  lang: Language;
}

export const CommunityView: React.FC<CommunityViewProps> = ({ posts, user, lang }) => {
  const t = translations[lang];
  const [likesMap, setLikesMap] = useState<Record<string, number>>({});
  const [activeMapRegion, setActiveMapRegion] = useState<string | null>(null);

  const toggleLike = (id: string, initialCount: number) => {
    setLikesMap((prev) => ({
      ...prev,
      [id]: (prev[id] ?? initialCount) + 1,
    }));
  };

  const mapLocations = [
    { id: 'tunis', name: 'Tunis & Cap Bon', lat: '36.8065', lng: '10.1815', count: '142 actions', highlight: 'Théâtre Municipal & Majels' },
    { id: 'sejnane', name: 'Sejnane & Bizerte', lat: '37.0561', lng: '9.2384', count: '89 actions', highlight: 'Poterie UNESCO & Forêts' },
    { id: 'sahel', name: 'Sousse & Sahel', lat: '35.8256', lng: '10.6369', count: '115 actions', highlight: 'Saboun Akhdar & Huileries' },
    { id: 'sfax', name: 'Sfax & Kerkennah', lat: '34.7406', lng: '10.7603', count: '98 actions', highlight: 'Compost Fritou & Solaires' },
    { id: 'kairouan', name: 'Kairouan & Centre', lat: '35.6781', lng: '10.0963', count: '76 actions', highlight: 'Semences Autochtones' },
    { id: 'tozeur', name: 'Tozeur & Sud', lat: '33.9197', lng: '8.1336', count: '64 actions', highlight: 'Architecture Tobia & Oasis' },
  ];

  return (
    <div className="space-y-6 pb-24">
      {/* Hero Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-900 via-emerald-900 to-slate-900 text-white p-6 shadow-xl border border-teal-700/40">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-400/20 text-teal-300 text-xs font-semibold mb-3 border border-teal-400/30">
              <MapPin className="w-3.5 h-3.5" />
              <span>{t.tabCommunity}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              {lang === 'fr'
                ? 'L\'Impact Citoyen en Tunisie'
                : 'الأثر المواطني والبيئي في تونس'}
            </h1>
            <p className="mt-2 text-sm text-teal-100 leading-relaxed opacity-95">
              {lang === 'fr'
                ? 'Chaque geste individuel renforce notre résilience collective face au changement climatique.'
                : 'كل حركة فردية تعزز قدرتنا الجماعية على الصمود أمام التغيرات المناخية.'}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20 shrink-0 text-center min-w-[150px]">
            <span className="text-2xl font-black text-amber-300 block">
              {user.co2SavedKg} kg
            </span>
            <span className="text-xs text-white/90 font-semibold">
              {t.co2Saved}
            </span>
          </div>
        </div>
      </div>

      {/* Tunisia Interactive Eco-Map Representation */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>{t.ecoMapTunisia}</span>
          </h3>
          <span className="text-xs text-slate-500 font-medium">6 Régions Éco-Actives</span>
        </div>

        {/* Simulated Map Visualizer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {mapLocations.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setActiveMapRegion(activeMapRegion === loc.id ? null : loc.id)}
              className={`p-3 rounded-2xl text-left border transition-all ${
                activeMapRegion === loc.id
                  ? 'bg-emerald-50 border-emerald-500 shadow-xs'
                  : 'bg-slate-50 border-slate-200/80 hover:bg-slate-100'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-xs">{loc.name}</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                  {loc.count}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                📍 {loc.highlight}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Community Feed & Leaderboard Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500 fill-amber-400" />
            <span>{t.recentActions}</span>
          </h3>

          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs space-y-3"
            >
              {/* Post Author Bar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={post.avatar}
                    alt={post.author}
                    className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-slate-900 text-sm">{post.author}</span>
                      {post.verified && (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600 fill-emerald-100" />
                      )}
                    </div>
                    <span className="text-[11px] text-slate-400">
                      📍 {post.city} • {post.timeAgo[lang]}
                    </span>
                  </div>
                </div>

                <div className="bg-amber-50 text-amber-900 font-bold text-xs px-2.5 py-1 rounded-full border border-amber-200 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  <span>+{post.pointsEarned} pts</span>
                </div>
              </div>

              {/* Action Title */}
              <p className="text-xs text-slate-800 font-medium leading-relaxed">
                {post.actionTitle[lang]}
              </p>

              {/* Optional Attached Image */}
              {post.image && (
                <div className="rounded-2xl overflow-hidden h-48 bg-slate-100">
                  <img
                    src={post.image}
                    alt="Preuve d'action"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              {/* Action bar */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <button
                  onClick={() => toggleLike(post.id, post.likes)}
                  className="flex items-center gap-1.5 hover:text-red-500 transition-colors"
                >
                  <Heart className="w-4 h-4 text-red-500 fill-red-100" />
                  <span>{likesMap[post.id] ?? post.likes} Bravo</span>
                </button>

                <div className="flex items-center gap-1 text-emerald-700 font-medium">
                  <Droplets className="w-4 h-4 text-emerald-600" />
                  <span>-{post.co2SavedKg} kg CO₂</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Leaderboard Sidebar */}
        <div className="space-y-4">
          <h3 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500 fill-amber-400" />
            <span>{t.topCitizens}</span>
          </h3>

          <div className="bg-white rounded-3xl border border-slate-200/80 p-4 shadow-xs space-y-3">
            {[
              { rank: 1, name: 'Sarra Chaabane', city: 'Nabeul', points: 1420, badge: '🥇' },
              { rank: 2, name: 'Youssef Trabelsi', city: 'Kairouan', points: 1280, badge: '🥈' },
              { rank: 3, name: 'Amine Mansouri (Vous)', city: 'Tunis', points: user.totalPointsEarned, badge: '🥉' },
              { rank: 4, name: 'Meriem Ben Ammar', city: 'Sfax', points: 720, badge: '4' },
            ].map((c) => (
              <div
                key={c.rank}
                className={`flex items-center justify-between p-2.5 rounded-2xl ${
                  c.rank === 3 ? 'bg-emerald-50 border border-emerald-200' : 'bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base font-extrabold text-slate-700 w-5 text-center">
                    {c.badge}
                  </span>
                  <div>
                    <span className="font-bold text-slate-900 text-xs block">{c.name}</span>
                    <span className="text-[10px] text-slate-500">📍 {c.city}</span>
                  </div>
                </div>

                <span className="font-extrabold text-xs text-amber-800">
                  {c.points} pts
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
