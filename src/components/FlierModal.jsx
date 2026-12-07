import { useEffect } from 'react';
import { MapPin, X } from 'lucide-react';

export default function FlierModal({ onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl overflow-hidden bg-stage-elevated border border-cream/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close flier"
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-cream hover:bg-black"
        >
          <X size={20} />
        </button>

        <img
          src="/flier.jpg"
          alt="JOLiC 5.0 Official Event Flier — Dec 13, Ile-Ife"
          className="w-full max-h-[75vh] object-contain bg-stage"
        />

        <div className="p-4 flex flex-wrap items-center justify-between gap-2 bg-stage text-cream border-t border-white/10">
          <div className="flex items-start gap-2 text-xs text-cream/80 min-w-0 flex-1">
            {/* <MapPin size={15} className="text-limepop shrink-0 mt-0.5" /> */}
            {/* <span>Lambua Estate, Beside MRS Filling Station, Ife-Ibadan Expressway, Ile-Ife</span> */}
          </div>
          {/* <span className="px-2.5 py-1 rounded bg-limepop text-[#14110F] font-display text-xs tracking-wider uppercase font-bold shrink-0">
            DEC 13 · ILE IFE
          </span> */}
        </div>
      </div>
    </div>
  );
}
