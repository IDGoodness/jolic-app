import { useEffect } from 'react';
import { PlusSquare, Share } from 'lucide-react';

export default function InstallModal({ isIOS, onInstall, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-black/55 dark:bg-black/75 flex items-end sm:items-center justify-center p-4" onClick={onClose}>
      <div className="w-full max-w-sm rounded-xl bg-paper text-[#14110F] dark:bg-stage-elevated dark:text-cream border border-stone-300 dark:border-white/15 p-5" onClick={(e) => e.stopPropagation()}>
        <h2 className="font-display text-xl font-bold tracking-wide uppercase mb-2">Install JOLiC 5.0</h2>
        <p className="text-sm text-stone-600 dark:text-cream/70 mb-4">
          Add the lyrics to your home screen for offline use during the concert.
        </p>

        {isIOS ? (
          <>
            <ol className="space-y-2.5 text-sm text-stone-700 dark:text-cream/85 mb-5">
              <li className="flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-paper-card dark:bg-white/10 text-xs font-bold shrink-0">1</span>
                <span className="flex items-center gap-1.5 flex-wrap">
                  Tap the <Share size={16} className="inline text-crimson dark:text-limepop" /> <strong>Share</strong> button in Safari
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-paper-card dark:bg-white/10 text-xs font-bold shrink-0">2</span>
                <span className="flex items-center gap-1.5 flex-wrap">
                  Choose <PlusSquare size={16} className="inline text-crimson dark:text-limepop" /> <strong>Add to Home Screen</strong>
                </span>
              </li>
            </ol>
            <div className="flex justify-end">
              <button onClick={onClose} className="px-4 py-2 rounded-full bg-limepop text-[#14110F] text-sm font-semibold">
                Got it
              </button>
            </div>
          </>
        ) : (
          <div className="flex gap-2 justify-end">
            <button onClick={onClose} className="px-4 py-2 text-sm text-stone-600 dark:text-cream/65">Not now</button>
            <button onClick={onInstall} className="px-4 py-2 rounded-full bg-limepop text-[#14110F] text-sm font-semibold">Install</button>
          </div>
        )}
      </div>
    </div>
  );
}
