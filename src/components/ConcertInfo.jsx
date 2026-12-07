import { Image, MapPin } from 'lucide-react';

export default function ConcertInfo({ totalTracks, onOpenFlier }) {
  return (
    <section className="mx-4 mt-4 mb-5 rounded-2xl stage-hero border border-stone-300/80 dark:border-crimson/40 p-4 sm:p-6 transition-colors overflow-hidden">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-crimson dark:text-amber-300/90">
              Judah Olorunmaiye · Live in Concert
            </span>
          </div>

          <div className="mt-1.5 flex items-baseline gap-2.5">
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight uppercase leading-none text-[#14110F] dark:text-cream">
              JOLiC
            </h1>
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#14110F] text-cream dark:bg-black dark:text-cream border border-cream/20 font-display text-lg sm:text-xl font-bold leading-none">
              5.0
            </span>
          </div>

          <p className="mt-2 text-xs sm:text-sm text-stone-700 dark:text-cream/80 leading-snug">
            Compelling Consecration, Provoking Repentance · <em className="font-medium text-[#14110F] dark:text-cream">Inspiring Worship</em>
          </p>
        </div>

        <button
          onClick={onOpenFlier}
          aria-label="View event flier"
          className="group relative shrink-0 w-16 sm:w-20 aspect-[4/5] rounded-t-full rounded-b-lg overflow-hidden border-2 border-[#14110F]/20 dark:border-cream/35 shadow-lg hover:scale-[1.03] transition-transform"
        >
          <img
            src="/flier.jpg"
            alt="JOLiC 5.0 flier preview"
            className="w-full h-full object-cover"
          />
          <span className="absolute inset-x-0 bottom-0 bg-black/75 text-cream text-[10px] font-medium py-0.5 flex items-center justify-center gap-1">
            {/* <Image size={10} /> Flier */}
          </span>
        </button>
      </div>

      {/* Poster strip blocks inspired by the flier footer */}
      <div className="mt-4 flex flex-wrap items-stretch gap-2">
        {/* <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/90 dark:bg-cream text-[#14110F] text-xs leading-tight max-w-full sm:max-w-md shadow-sm">
          <MapPin size={14} className="text-crimson shrink-0" />
          <span className="font-medium">Lambua Estate, Beside MRS Filling Station, Ife-Ibadan Expressway, Ile-Ife</span>
        </div> */}

        <div className="flex items-stretch gap-1.5">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-white/90 dark:bg-cream text-[#14110F] font-display text-sm sm:text-base font-bold tracking-wide uppercase shadow-sm">
            DEC 13
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-md bg-limepop text-[#14110F] font-display text-sm sm:text-base font-bold tracking-wide uppercase shadow-sm">
            ILE IFE
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#14110F] text-cream dark:bg-black/80 border border-white/15 font-display text-xs sm:text-sm font-medium tracking-wider uppercase">
            {totalTracks} Tracks
          </span>
        </div>
      </div>
    </section>
  );
}
