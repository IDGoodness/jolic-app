import { useEffect } from 'react';

export function useWakeLock(isActive) {
  useEffect(() => {
    if (!isActive || !('wakeLock' in navigator)) return undefined;
    let lock = null;
    let cancelled = false;

    const request = async () => {
      try {
        lock = await navigator.wakeLock.request('screen');
        if (cancelled) lock.release().catch(() => {});
      } catch (err) {
        console.warn('Wake Lock request failed:', err);
      }
    };

    // Browsers release the lock when the tab is hidden; re-acquire on return.
    const onVisible = () => { if (document.visibilityState === 'visible') request(); };

    request();
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
      if (lock) lock.release().catch(() => {});
    };
  }, [isActive]);
}
