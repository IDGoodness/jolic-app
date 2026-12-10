import { useEffect, useMemo, useRef, useState } from 'react';
import songsData from './data/songs.json';
import Navbar from './components/Navbar.jsx';
import SongCard from './components/SongCard.jsx';
import LyricReader from './components/LyricReader.jsx';
import InstallModal from './components/InstallModal.jsx';
import ConcertInfo from './components/ConcertInfo.jsx';
import MenuDrawer from './components/MenuDrawer.jsx';
import FlierModal from './components/FlierModal.jsx';
import { Analytics } from "@vercel/analytics/react";
import { useAudioPlayer } from './audio-player-context.jsx';

const FAV_KEY = 'jolic-favorites';
const THEME_KEY = 'jolic-theme';
const BASE_FILTERS = [
  { id: 'setlist', label: 'Setlist Order' },
  { id: 'all', label: 'All (A–Z)' },
  { id: 'favorites', label: 'Favorites' },
];

const isIOSDevice = () => {
  if (typeof navigator === 'undefined') return false;
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
};

const isStandaloneMode = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
};

const songs = [...songsData].sort((a, b) => a.order - b.order);

const CATEGORIES = [];
for (const song of songs) {
  const existing = CATEGORIES.find((c) => c.id === song.category);
  if (existing) existing.count += 1;
  else CATEGORIES.push({ id: song.category, label: song.category, count: 1 });
}

const ALL_FILTERS = [...BASE_FILTERS, ...CATEGORIES];

export default function App() {
  const { currentSong } = useAudioPlayer();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('setlist');
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem(THEME_KEY) || 'dark'; } catch { return 'dark'; }
  });
  const [favorites, setFavorites] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem(FAV_KEY)) || []); } catch { return new Set(); }
  });
  const [openIndex, setOpenIndex] = useState(null);
  const [showInstall, setShowInstall] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showFlier, setShowFlier] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(isStandaloneMode);
  const scrollRef = useRef(0);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#0d0a09' : '#f6f4ea');
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(FAV_KEY, JSON.stringify([...favorites]));
  }, [favorites]);

  useEffect(() => {
    const onPrompt = (e) => { e.preventDefault(); setDeferredPrompt(e); };
    const onInstalled = () => { setDeferredPrompt(null); setIsInstalled(true); setShowInstall(false); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  // Restore list scroll position when returning from the reader.
  useEffect(() => {
    if (openIndex === null && wasOpenRef.current) {
      window.scrollTo(0, scrollRef.current);
    }
    wasOpenRef.current = openIndex !== null;
  }, [openIndex]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = filter === 'all' ? [...songs].sort((a, b) => a.title.localeCompare(b.title)) : songs;
    if (filter === 'favorites') list = list.filter((s) => favorites.has(s.id));
    else if (filter !== 'setlist' && filter !== 'all') list = list.filter((s) => s.category === filter);
    if (q) {
      list = list.filter((s) =>
        s.title.toLowerCase().includes(q) ||
        s.lyrics.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        (s.scripture && s.scripture.toLowerCase().includes(q))
      );
    }
    return list;
  }, [query, filter, favorites]);

  const groupedSections = useMemo(() => {
    if (filter === 'all' || filter === 'favorites') return null;
    const sections = [];
    const byCategory = new Map();
    visible.forEach((song, idx) => {
      let group = byCategory.get(song.category);
      if (!group) {
        group = { category: song.category, items: [] };
        byCategory.set(song.category, group);
        sections.push(group);
      }
      group.items.push({ song, idx });
    });
    return sections;
  }, [visible, filter]);

  const toggleFavorite = (id) => setFavorites((prev) => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });

  const openSong = (index) => {
    scrollRef.current = window.scrollY;
    setOpenIndex(index);
  };

  const install = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    }
    setShowInstall(false);
  };

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  const showIOSGuide = !isInstalled && !deferredPrompt && isIOSDevice();
  const canInstall = !isInstalled && (!!deferredPrompt || showIOSGuide);

  return (
    <div className={`min-h-screen bg-paper text-[#14110F] dark:bg-stage dark:text-cream transition-colors ${currentSong ? 'pb-24' : ''}`}>
      <Navbar
        query={query}
        onQuery={setQuery}
        canInstall={canInstall}
        onInstall={() => setShowInstall(true)}
        onMenu={() => setShowMenu(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <ConcertInfo
        totalTracks={songs.length}
        onOpenFlier={() => setShowFlier(true)}
      />
      <div className="sticky top-14 z-10 flex gap-2 px-4 py-3 bg-paper/95 dark:bg-stage/95 backdrop-blur-sm transition-colors overflow-x-auto no-scrollbar">
        {ALL_FILTERS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-3.5 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
              filter === f.id
                ? "bg-[#14110F] text-cream dark:bg-limepop dark:text-[#14110F] font-semibold"
                : "bg-paper-card text-[#14110F] hover:bg-stone-300/80 dark:bg-white/10 dark:text-cream/85 dark:hover:bg-white/15"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="px-4 py-8 text-stone-500 dark:text-cream/50">
          No songs match.
        </p>
      ) : groupedSections ? (
        <div className="space-y-8 px-4 pb-10">
          {groupedSections.map((section) => (
            <section key={section.category}>
              <div className="flex items-baseline justify-between gap-3 pb-3 mb-4 border-b border-stone-300/80 dark:border-white/10">
                <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#14110F] dark:text-cream">
                  {section.category}
                </h2>
                <span className="text-xs font-medium uppercase tracking-wider text-crimson dark:text-limepop shrink-0">
                  {section.items.length}{" "}
                  {section.items.length === 1 ? "song" : "songs"}
                </span>
              </div>
              <ul className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {section.items.map(({ song, idx }) => (
                  <li key={song.id} className="list-none">
                    <SongCard
                      song={song}
                      isFavorite={favorites.has(song.id)}
                      onToggleFavorite={toggleFavorite}
                      onOpen={() => openSong(idx)}
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-x-4 gap-y-5 px-4 pb-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((song, idx) => (
            <li key={song.id} className="list-none">
              <SongCard
                song={song}
                isFavorite={favorites.has(song.id)}
                onToggleFavorite={toggleFavorite}
                onOpen={() => openSong(idx)}
              />
            </li>
          ))}
        </ul>
      )}

      {openIndex !== null && visible[openIndex] && (
        <LyricReader
          song={visible[openIndex]}
          isAudioActive={Boolean(currentSong)}
          index={openIndex}
          total={visible.length}
          theme={theme}
          onToggleTheme={toggleTheme}
          onPrev={() => setOpenIndex((i) => Math.max(0, i - 1))}
          onNext={() =>
            setOpenIndex((i) => Math.min(visible.length - 1, i + 1))
          }
          onClose={() => setOpenIndex(null)}
        />
      )}

      {showMenu && (
        <MenuDrawer
          filters={BASE_FILTERS}
          categories={CATEGORIES}
          activeFilter={filter}
          favoritesCount={favorites.size}
          totalTracks={songs.length}
          canInstall={canInstall}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSelectFilter={setFilter}
          onOpenFlier={() => setShowFlier(true)}
          onInstall={() => setShowInstall(true)}
          onClose={() => setShowMenu(false)}
        />
      )}

      {showFlier && <FlierModal onClose={() => setShowFlier(false)} />}
      {showInstall && (
        <InstallModal
          isIOS={showIOSGuide}
          onInstall={install}
          onClose={() => setShowInstall(false)}
        />
      )}
      <Analytics />
    </div>
  );
}
