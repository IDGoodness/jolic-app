import { Heart } from 'lucide-react';

// Curated stage gradients inspired by the JOLiC 5.0 flier (crimson, espresso, spotlight amber, smoked olive, curtain charcoal).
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
  const trackLabel = String(song.categoryOrder ?? song.order).padStart(2, '0');
  const subtitle = song.scripture ? `${song.category} · ${song.scripture}` : song.category;

  return (
    <article className="group flex flex-col">
      <button
        onClick={onOpen}
        className="relative aspect-video w-full overflow-hidden rounded-xl text-left text-cream ring-1 ring-inset ring-white/10 shadow-sm"
        aria-label={`Open ${song.title}`}
      >
        {cover ? (
          <img
            src={cover}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 transition-transform duration-300 group-hover:scale-105"
            style={{ background: bg }}
          />
        )}
        {cover && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/5" />
        )}
        <div className="pointer-events-none absolute inset-2 rounded-t-[2.5rem] rounded-b-lg border border-cream/15" />
        <span className="absolute bottom-2.5 right-3 rounded bg-black/80 px-2 py-0.5 font-display text-xs tracking-wider text-limepop">
          #{trackLabel}
        </span>
        <div className="absolute inset-0 flex items-center justify-center px-6 py-4 text-center">
          <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide leading-tight line-clamp-3 drop-shadow text-cream">
            {song.title}
          </span>
        </div>
      </button>
      <div className="flex gap-3 pt-2.5">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm leading-snug line-clamp-2">
            {song.title}
          </h3>
          <p className="text-xs text-stone-600 dark:text-cream/60 mt-0.5 truncate">
            {subtitle}
          </p>
        </div>
        <button
          onClick={() => onToggleFavorite(song.id)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="self-start p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
        >
          <Heart
            size={18}
            className={
              isFavorite
                ? "fill-red-500 text-red-500"
                : "text-stone-500 dark:text-cream/55"
            }
          />
        </button>
      </div>
    </article>
  );
}
