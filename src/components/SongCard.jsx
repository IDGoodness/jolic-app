import { ChevronRight, Heart, Music2 } from 'lucide-react';

const STAGE_GRADIENTS = [
  'linear-gradient(135deg, #641216 0%, #1C0708 100%)',
  'linear-gradient(135deg, #432315 0%, #140B07 100%)',
  'linear-gradient(135deg, #54330D 0%, #170F05 100%)',
  'linear-gradient(135deg, #2B3814 0%, #0E1207 100%)',
  'linear-gradient(135deg, #3A181B 0%, #12090A 100%)',
];

export default function SongCard({ song, isFavorite, onToggleFavorite, onOpen }) {
  const bg = STAGE_GRADIENTS[(song.order - 1) % STAGE_GRADIENTS.length];
  const cover = song.youtubeId?.trim() ? `/song-covers/${song.id}.jpg` : null;
  const subtitle = song.scripture ? `${song.category} · ${song.scripture}` : song.category;

  return (
    <article className="flex min-w-0 items-center gap-2 rounded-xl border border-stone-300/70 bg-paper-card/70 p-2 transition-colors hover:bg-paper-card dark:border-white/10 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${song.title}`}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
        <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-black/10 ring-1 ring-inset ring-black/10 dark:bg-white/10 dark:ring-white/10">
          {cover ? (
            <img
              src={cover}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          ) : (
            <span
              className="flex h-full w-full items-center justify-center text-cream/75"
              style={{ background: bg }}
            >
              <Music2 size={22} aria-hidden="true" />
            </span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold leading-snug text-[#14110F] dark:text-cream">
            {song.title}
          </span>
          <span className="mt-0.5 block truncate text-xs text-stone-600 dark:text-cream/60">
            {subtitle}
          </span>
        </span>
        <ChevronRight
          size={18}
          aria-hidden="true"
          className="shrink-0 text-stone-500/70 dark:text-cream/40"
        />
      </button>
      <button
        type="button"
        onClick={() => onToggleFavorite(song.id)}
        aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        className="shrink-0 rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10"
      >
        <Heart
          size={18}
          className={
            isFavorite
              ? 'fill-red-500 text-red-500'
              : 'text-stone-500 dark:text-cream/55'
          }
        />
      </button>
    </article>
  );
}
