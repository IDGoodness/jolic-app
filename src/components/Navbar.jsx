import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Search, Download, Menu, X, Sun, Moon } from 'lucide-react';

function SearchInput({ query, onQuery, inputRef, onEscape }) {
  return (
    <div className="flex flex-1 min-w-0 items-center rounded-full border border-stone-300 bg-white dark:border-white/15 dark:bg-stage-elevated focus-within:border-crimson dark:focus-within:border-limepop transition-colors">
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Escape' && onEscape) onEscape(); }}
        placeholder="Search songs and lyrics"
        className="flex-1 min-w-0 bg-transparent px-4 py-1.5 text-sm outline-none placeholder-stone-400 dark:placeholder-cream/40"
      />
      {query && (
        <button
          onClick={() => { onQuery(''); inputRef?.current?.focus(); }}
          aria-label="Clear search"
          className="p-1.5 text-stone-500 hover:text-[#14110F] dark:text-cream/60 dark:hover:text-cream shrink-0"
        >
          <X size={16} />
        </button>
      )}
      <Search size={18} className="mr-3 ml-1 text-stone-500 dark:text-cream/60 shrink-0" />
    </div>
  );
}

export default function Navbar({ query, onQuery, onInstall, canInstall, onMenu, theme, onToggleTheme }) {
  const isDark = theme === 'dark';
  const [mobileSearch, setMobileSearch] = useState(false);
  const mobileInputRef = useRef(null);

  useEffect(() => {
    if (mobileSearch) mobileInputRef.current?.focus();
  }, [mobileSearch]);

  const closeMobileSearch = () => {
    setMobileSearch(false);
    onQuery('');
  };

  const showMobileBar = mobileSearch || query.length > 0;

  return (
    <header className="sticky top-0 z-20 bg-paper/95 dark:bg-stage/95 backdrop-blur-sm border-b border-stone-300/70 dark:border-white/10 transition-colors flex items-center gap-2 sm:gap-3 px-2 sm:px-4 h-14">
      {showMobileBar && (
        <div className="flex sm:hidden flex-1 items-center gap-2 min-w-0">
          <button
            onClick={closeMobileSearch}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 shrink-0"
            aria-label="Close search"
          >
            <ArrowLeft size={20} />
          </button>
          <SearchInput
            query={query}
            onQuery={onQuery}
            inputRef={mobileInputRef}
            onEscape={closeMobileSearch}
          />
        </div>
      )}

      <div className={`${showMobileBar ? 'hidden sm:flex' : 'flex'} flex-1 items-center gap-2 sm:gap-3 min-w-0`}>
        <button onClick={onMenu} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 shrink-0" aria-label="Open menu">
          <Menu size={22} />
        </button>
        <div className="flex items-center gap-2 shrink-0">
          <img src="/pwa-192x192.png" alt="JOLiC" className="h-7 w-7 rounded-full" />
          <span className="font-display font-bold tracking-wide text-xl">JOLiC</span>
          <span className="px-1.5 py-0.5 rounded bg-limepop text-[#14110F] font-display text-[11px] font-bold leading-none">
            5.0
          </span>
        </div>

        <div className="hidden sm:flex flex-1 min-w-0 justify-center max-w-xl mx-auto">
          <SearchInput query={query} onQuery={onQuery} />
        </div>

        <div className="flex items-center gap-1 sm:gap-2 ml-auto sm:ml-0 shrink-0">
          <button
            onClick={() => setMobileSearch(true)}
            aria-label="Search songs and lyrics"
            className="sm:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-stone-700 dark:text-cream/85"
          >
            <Search size={20} />
          </button>
          <button
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-stone-700 dark:text-cream/85"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          {canInstall && (
            <button onClick={onInstall} className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#14110F] text-cream dark:bg-limepop dark:text-[#14110F] text-sm font-semibold shrink-0">
              <Download size={16} /> <span className="hidden sm:inline">Install</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
