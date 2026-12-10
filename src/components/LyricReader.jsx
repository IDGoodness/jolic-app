import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Moon, Pause, Play, Sun, X } from 'lucide-react';
import { useWakeLock } from '../hooks/useWakeLock.js';
import { getYouTubeVideoId, useAudioPlayer } from '../audio-player-context.jsx';

const SIZES = ['text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl'];

const HEADER_RE = /^\[?\s*(chorus(?:\s*\d+)?|bridge|rap(?:\s*\d+)?|verse(?:\s*\d+)?|stanza(?:\s*\d+)?|vamp|end|closing)\s*(?:[:;.]|\.{2,})?\s*(.*)$/i;

function formatLabel(keyword) {
  return keyword.replace(/\s+/g, ' ').trim().replace(/\b\w/g, (c) => c.toUpperCase());
}

// Splits lyrics into blocks on blank lines and tags each block with its section type.
export function parseSections(text) {
  return text.split(/\n\s*\n/).map((raw) => {
    const lines = raw.trim().split('\n').map((l) => l.trim());
    const first = lines[0] || '';
    let label = null;

    const match = first.match(HEADER_RE);
    if (match) {
      const [, keyword, rest] = match;
      const cleanKey = keyword.toLowerCase();
      const restTrimmed = rest.trim().replace(/\]$/, '').trim();

      if (cleanKey === 'closing') {
        label = restTrimmed ? `Closing · ${restTrimmed}` : 'Closing';
        if (lines.length > 1) lines.shift();
      } else if (!restTrimmed && lines.length === 1) {
        // Standalone cue like "Chorus..." stays visible as a cue line.
        label = formatLabel(keyword);
      } else {
        label = formatLabel(keyword);
        if (restTrimmed) lines[0] = restTrimmed;
        else lines.shift();
      }
    } else if (/^(call|say)\s*:/i.test(first)) {
      label = 'Call & Response';
    }

    return { label, lines };
  });
}

export default function LyricReader({ song, index, total, theme, onToggleTheme, onPrev, onNext, onClose, isAudioActive }) {
  const [sizeIdx, setSizeIdx] = useState(2);
  const mainRef = useRef(null);
  const isDark = theme === 'dark';
  const { currentSong, isPlaying, isOnline, playSong, togglePlay } = useAudioPlayer();
  const isCurrentSong = currentSong?.id === song.id;
  const canPlay = Boolean(getYouTubeVideoId(song.youtubeId)) && isOnline;
  useWakeLock(true);

  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0;
  }, [song.id]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && index > 0) onPrev();
      else if (e.key === 'ArrowRight' && index < total - 1) onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [index, total, onPrev, onNext, onClose]);

  return (
    <div className={`fixed inset-0 z-50 bg-paper text-[#14110F] dark:bg-stage-elevated dark:text-cream flex flex-col transition-colors ${isAudioActive ? 'pb-24' : ''}`}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-stone-300/80 dark:border-white/10">
        <button
          onClick={onClose}
          aria-label="Close"
          className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
        >
          <X size={22} />
        </button>
        <div className="text-center min-w-0 px-2">
          <p className="truncate font-display text-lg tracking-wide uppercase font-bold">
            {song.title}
          </p>
          <p className="truncate text-xs text-stone-600 dark:text-cream/60">
            {song.category}
            {song.scripture ? ` · ${song.scripture}` : ""} · {index + 1} of{" "}
            {total}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="p-1.5 rounded bg-paper-card hover:bg-stone-300/80 dark:bg-white/10 dark:hover:bg-white/20"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setSizeIdx((i) => Math.max(0, i - 1))}
            className="px-2 py-1 rounded bg-paper-card hover:bg-stone-300/80 dark:bg-white/10 dark:hover:bg-white/20 text-sm"
            aria-label="Smaller text"
          >
            A-
          </button>
          <button
            onClick={() => setSizeIdx((i) => Math.min(SIZES.length - 1, i + 1))}
            className="px-2 py-1 rounded bg-paper-card hover:bg-stone-300/80 dark:bg-white/10 dark:hover:bg-white/20 text-base"
            aria-label="Larger text"
          >
            A+
          </button>
        </div>
      </div>

      <main
        ref={mainRef}
        className={`flex-1 overflow-y-auto px-6 py-6 ${SIZES[sizeIdx]} leading-relaxed`}
      >
        {parseSections(song.lyrics).map((section, i) => (
          <section key={i} className="mb-6">
            {section.label && (
              <p className="font-display text-xs uppercase tracking-[0.18em] font-bold text-crimson dark:text-limepop mb-1">
                {section.label}
              </p>
            )}
            {section.lines.map((line, j) => (
              <p key={j}>{line}</p>
            ))}
          </section>
        ))}
      </main>

      <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-stone-300/80 dark:border-white/10">
        <button
          onClick={onPrev}
          disabled={index === 0}
          className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30"
        >
          <ChevronLeft size={20} /> Prev
        </button>
        <button
          onClick={onNext}
          disabled={index === total - 1}
          className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30"
        >
          Next <ChevronRight size={20} />
        </button>
        <button
          type="button"
          onClick={() => (isCurrentSong ? togglePlay() : playSong(song))}
          disabled={!canPlay}
          aria-label={
            !isOnline ? 'Audio unavailable offline' :
              !getYouTubeVideoId(song.youtubeId) ? 'Audio is not available for this song' :
                isCurrentSong && isPlaying ? 'Pause song' : 'Play song'
          }
          className="flex items-center gap-2 rounded-lg bg-crimson px-3 py-2 text-sm font-semibold text-cream hover:bg-crimson-deep disabled:cursor-not-allowed disabled:opacity-45 dark:bg-limepop dark:text-[#14110F] dark:hover:bg-limepop/80"
        >
          {isCurrentSong && isPlaying ? <Pause size={17} /> : <Play size={17} />}
          <span>
            {!isOnline ? 'Offline' :
              !getYouTubeVideoId(song.youtubeId) ? 'Add YouTube ID' :
                isCurrentSong && isPlaying ? 'Pause' : 'Play'}
          </span>
        </button>
      </div>
    </div>
  );
}
