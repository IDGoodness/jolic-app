import { useEffect } from 'react';
import { Download, Heart, Image, ListMusic, MapPin, Moon, Music2, Sun, X } from 'lucide-react';

const FILTER_ICONS = {
  setlist: ListMusic,
  all: Music2,
  favorites: Heart,
};

export default function MenuDrawer({
  filters,
  activeFilter,
  favoritesCount,
  totalTracks,
  canInstall,
  theme,
  onToggleTheme,
  onSelectFilter,
  onOpenFlier,
  onInstall,
  onClose,
}) {
  const isDark = theme === 'dark';

  useEffect(() => {
    const onKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-40 bg-black/55 dark:bg-black/75 flex" onClick={onClose}>
      <aside
        className="w-72 max-w-[85vw] h-full bg-paper text-[#14110F] dark:bg-stage-elevated dark:text-cream border-r border-stone-300 dark:border-white/10 flex flex-col p-4"
        onClick={(e) => e.stopPropagation()}
        aria-label="Navigation menu"
      >
        <div className="flex items-center justify-between pb-4 border-b border-stone-300/80 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <img src="/pwa-192x192.png" alt="JOLiC" className="h-8 w-8 rounded-full" />
            <div>
              <p className="font-display text-lg font-bold leading-tight tracking-wide">JOLiC 5.0</p>
              <p className="text-xs text-stone-600 dark:text-cream/60">Official Lyrics App</p>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close menu" className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10">
            <X size={20} />
          </button>
        </div>

        <nav className="mt-4 flex flex-col gap-1">
          {filters.map((f) => {
            const Icon = FILTER_ICONS[f.id] || Music2;
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => { onSelectFilter(f.id); onClose(); }}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition ${
                  active
                    ? 'bg-[#14110F] text-cream dark:bg-limepop dark:text-[#14110F] font-semibold'
                    : 'text-stone-700 hover:bg-black/5 dark:text-cream/85 dark:hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon size={18} />
                  {f.label}
                </span>
                {f.id === 'favorites' && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      active
                        ? 'bg-white/20 text-cream dark:bg-black/15 dark:text-[#14110F]'
                        : 'bg-paper-card text-stone-600 dark:bg-white/10 dark:text-cream/60'
                    }`}
                  >
                    {favoritesCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-4 pt-4 border-t border-stone-300/80 dark:border-white/10 flex flex-col gap-1">
          {/* <button
            onClick={() => { onClose(); onOpenFlier(); }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-stone-700 hover:bg-black/5 dark:text-cream/85 dark:hover:bg-white/10 transition"
          >
            <Image size={18} />
            View Event Flier
          </button> */}
          <button
            onClick={onToggleTheme}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-stone-700 hover:bg-black/5 dark:text-cream/85 dark:hover:bg-white/10 transition"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
            {isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          </button>
        </div>

        {canInstall && (
          <button
            onClick={() => { onClose(); onInstall(); }}
            className="mt-3 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-limepop text-[#14110F] text-sm font-semibold"
          >
            <Download size={16} /> Install for Offline Use
          </button>
        )}

        <div className="mt-auto pt-4 border-t border-stone-300/80 dark:border-white/10 text-xs text-stone-600 dark:text-cream/60 space-y-1.5">
          <p className="font-semibold text-[#14110F] dark:text-cream">Judah Olorunmaiye · JOLiC 5.0</p>
          <p className="italic">Compelling Consecration, Provoking Repentance, Inspiring Worship</p>
          <p className="flex items-start gap-1.5 pt-1">
            <MapPin size={13} className="text-crimson dark:text-limepop shrink-0 mt-0.5" />
            <span>Lambua Estate, Beside MRS Filling Station, Ife-Ibadan Expressway, Ile-Ife</span>
          </p>
          <p className="font-medium text-[#14110F] dark:text-cream/80">DEC 13 · ILE IFE · {totalTracks} tracks</p>
        </div>
      </aside>
    </div>
  );
}
