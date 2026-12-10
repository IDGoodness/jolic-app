import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { AlertCircle, Pause, Play, SkipForward, X } from 'lucide-react';
import songsData from './data/songs.json';

const AudioPlayerContext = createContext(null);
const playlist = [...songsData].sort((a, b) => a.order - b.order);

export function getYouTubeVideoId(value) {
  if (typeof value !== 'string') return '';

  const input = value.trim();
  if (!input) return '';

  let videoId = input;
  if (/^https?:\/\//i.test(input)) {
    try {
      const url = new URL(input);
      const hostname = url.hostname.replace(/^www\./i, '').toLowerCase();
      if (hostname === 'youtu.be') {
        videoId = url.pathname.split('/').filter(Boolean)[0] || '';
      } else if (
        hostname === 'youtube.com' ||
        hostname === 'm.youtube.com' ||
        hostname === 'music.youtube.com' ||
        hostname === 'youtube-nocookie.com'
      ) {
        videoId = url.searchParams.get('v') || '';
        if (!videoId) {
          videoId = url.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/)?.[1] || '';
        }
      } else {
        return '';
      }
    } catch {
      return '';
    }
  } else {
    videoId = input.split(/[?&#]/, 1)[0].trim();
  }

  return /^[A-Za-z0-9_-]{11}$/.test(videoId) ? videoId : '';
}

export function getHostedAudioUrl(value) {
  if (typeof value !== 'string') return '';
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

export function isSongPlayable(song) {
  return Boolean(
    getYouTubeVideoId(song?.youtubeId) || getHostedAudioUrl(song?.audioUrl),
  );
}

export function useAudioPlayer() {
  const context = useContext(AudioPlayerContext);
  if (!context) {
    throw new Error('useAudioPlayer must be used within AudioPlayerProvider');
  }
  return context;
}

function MiniPlayer({
  currentSong,
  isPlaying,
  isReady,
  isOnline,
  progress,
  duration,
  error,
  togglePlay,
  seekTo,
  playNext,
  stopPlayback,
}) {
  const visible = Boolean(currentSong);

  return (
    <>
      <div
        className={`fixed inset-x-0 bottom-0 z-[60] border-t border-stone-300 bg-paper/95 px-3 pt-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] text-[#14110F] shadow-[0_-8px_24px_rgba(0,0,0,0.18)] backdrop-blur-md transition-transform duration-300 dark:border-white/10 dark:bg-stage/95 dark:text-cream ${
          visible ? 'translate-y-0' : 'translate-y-full'
        }`}
        aria-hidden={!visible}
        inert={!visible}
      >
        <div className="mx-auto grid max-w-3xl grid-cols-[48px_minmax(0,1fr)_auto_auto_auto] items-center gap-x-2 gap-y-1">
          <div
            id="yt-audio-engine-slot"
            className="h-12 w-12 overflow-hidden rounded-lg bg-black/10 ring-1 ring-black/10 dark:bg-white/10 dark:ring-white/10"
          >
            <div
              id="yt-audio-engine"
              className="pointer-events-none h-12 w-12"
              aria-label="YouTube audio player"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {currentSong?.title || 'Select a song'}
            </p>
            <p className="truncate text-xs text-stone-600 dark:text-cream/60">
              {currentSong?.artist || 'Audio player'}
              {visible && !isOnline ? ' · Offline' : ''}
              {visible && isOnline && !isReady ? ' · Loading…' : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={togglePlay}
            disabled={!visible || !isOnline || !isReady}
            aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
            className="rounded-full p-2 hover:bg-black/5 disabled:opacity-40 dark:hover:bg-white/10"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button
            type="button"
            onClick={playNext}
            disabled={!visible || !isOnline}
            aria-label="Play next song"
            className="rounded-full p-2 hover:bg-black/5 disabled:opacity-40 dark:hover:bg-white/10"
          >
            <SkipForward size={20} />
          </button>
          <button
            type="button"
            onClick={stopPlayback}
            aria-label="Close audio player"
            className="rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10"
          >
            <X size={18} />
          </button>
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="1"
            value={Math.min(progress, duration || 0)}
            onChange={(event) => seekTo(Number(event.target.value))}
            disabled={!visible || !isOnline || !isReady || !duration}
            aria-label="Seek audio"
            className="col-span-3 h-1.5 w-full cursor-pointer accent-crimson disabled:cursor-not-allowed dark:accent-limepop"
          />
        </div>
      </div>
      {error && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 z-[70] flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-2 rounded-lg bg-stage px-4 py-2 text-sm text-cream shadow-lg"
        >
          <AlertCircle size={16} className="shrink-0 text-limepop" />
          <span>{error}</span>
        </div>
      )}
    </>
  );
}

export function AudioPlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isOnline, setIsOnline] = useState(
    () => typeof navigator !== 'undefined' && navigator.onLine,
  );
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState('');
  const [apiReady, setApiReady] = useState(false);
  const playerRef = useRef(null);
  const audioRef = useRef(null);
  const sourceTypeRef = useRef(null);
  const playerReadyRef = useRef(false);
  const currentSongRef = useRef(null);
  const pendingPlayRef = useRef(false);
  const apiCallbackRef = useRef(null);
  const progressIntervalRef = useRef(null);
  const errorTimeoutRef = useRef(null);
  const playNextRef = useRef(() => {});

  const showError = useCallback((message) => {
    setError(message);
    if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current);
    errorTimeoutRef.current = setTimeout(() => setError(''), 3500);
  }, []);

  useEffect(() => {
    const ensureApi = () => {
      if (!navigator.onLine) return;
      if (window.YT?.Player) {
        setApiReady(true);
        return;
      }

      if (!apiCallbackRef.current) {
        const previousCallback = window.onYouTubeIframeAPIReady;
        const callback = (...args) => {
          if (typeof previousCallback === 'function') previousCallback(...args);
          setApiReady(true);
        };
        apiCallbackRef.current = { callback, previousCallback };
        window.onYouTubeIframeAPIReady = callback;
      }

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.onerror = () => showError('Audio player could not be loaded.');
        document.head.appendChild(script);
      }
    };

    const handleOnline = () => {
      setIsOnline(true);
      ensureApi();
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    if (navigator.onLine) ensureApi();
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      if (apiCallbackRef.current &&
        window.onYouTubeIframeAPIReady === apiCallbackRef.current.callback) {
        window.onYouTubeIframeAPIReady = apiCallbackRef.current.previousCallback;
      }
      apiCallbackRef.current = null;
    };
  }, [showError]);

  const stopProgressPolling = useCallback(() => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }
  }, []);

  const startProgressPolling = useCallback(() => {
    stopProgressPolling();
    progressIntervalRef.current = setInterval(() => {
      if (sourceTypeRef.current === 'audio') {
        const audio = audioRef.current;
        if (!audio) return;
        setProgress(audio.currentTime || 0);
        setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
        return;
      }
      const player = playerRef.current;
      if (!player || !playerReadyRef.current) return;
      setProgress(player.getCurrentTime() || 0);
      setDuration(player.getDuration() || 0);
    }, 500);
  }, [stopProgressPolling]);

  const showAudioError = useCallback(() => {
    pendingPlayRef.current = false;
    sourceTypeRef.current = null;
    currentSongRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute('src');
      audioRef.current.load();
    }
    setCurrentSong(null);
    setIsPlaying(false);
    setIsReady(false);
    setProgress(0);
    setDuration(0);
    stopProgressPolling();
    showError('Hosted audio could not be loaded. Check its URL and storage access.');
  }, [showError, stopProgressPolling]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    const onCanPlay = () => {
      if (sourceTypeRef.current === 'audio') setIsReady(true);
    };
    const onLoadedMetadata = () => {
      if (sourceTypeRef.current === 'audio') {
        setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      }
    };
    const onPlay = () => {
      if (sourceTypeRef.current !== 'audio') return;
      setIsPlaying(true);
      startProgressPolling();
    };
    const onPause = () => {
      if (sourceTypeRef.current !== 'audio') return;
      setIsPlaying(false);
      stopProgressPolling();
    };
    const onEnded = () => {
      if (sourceTypeRef.current !== 'audio') return;
      setIsPlaying(false);
      stopProgressPolling();
      playNextRef.current();
    };
    const onError = () => {
      if (sourceTypeRef.current === 'audio') showAudioError();
    };

    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);
    return () => {
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.pause();
    };
  }, [showAudioError, startProgressPolling, stopProgressPolling]);

  const playSong = useCallback((song) => {
    const videoId = getYouTubeVideoId(song?.youtubeId);
    const audioUrl = getHostedAudioUrl(song?.audioUrl);
    if (!videoId && !audioUrl) {
      showError('Audio is not available for this song yet.');
      return;
    }
    if (!navigator.onLine) {
      showError('Audio playback is unavailable offline.');
      return;
    }

    currentSongRef.current = song;
    setCurrentSong(song);
    setProgress(0);
    setDuration(0);
    setIsPlaying(false);
    stopProgressPolling();

    if (audioUrl && !videoId) {
      sourceTypeRef.current = 'audio';
      pendingPlayRef.current = false;
      setIsReady(false);
      const player = playerRef.current;
      if (player && playerReadyRef.current) player.stopVideo();
      const audio = audioRef.current;
      if (!audio) {
        showAudioError();
        return;
      }
      audio.pause();
      audio.src = audioUrl;
      audio.load();
      audio.play().catch(showAudioError);
      return;
    }

    sourceTypeRef.current = 'youtube';
    setIsReady(false);
    pendingPlayRef.current = true;
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }

    const player = playerRef.current;
    if (player && playerReadyRef.current) {
      pendingPlayRef.current = false;
      setIsReady(true);
      player.loadVideoById(videoId);
    }
  }, [showAudioError, showError, stopProgressPolling]);

  const playNext = useCallback(() => {
    const current = currentSongRef.current;
    if (!current) return;
    const currentIndex = playlist.findIndex((song) => song.id === current.id);
    const nextSong = playlist
      .slice(currentIndex + 1)
      .find(isSongPlayable);
    if (nextSong) playSong(nextSong);
    else {
      sourceTypeRef.current = null;
      currentSongRef.current = null;
      if (audioRef.current) audioRef.current.pause();
      setCurrentSong(null);
      setIsPlaying(false);
      setIsReady(false);
      setProgress(0);
      setDuration(0);
      stopProgressPolling();
    }
  }, [playSong, stopProgressPolling]);
  playNextRef.current = playNext;

  useEffect(() => {
    if (!apiReady || playerRef.current) return undefined;
    const target = document.getElementById('yt-audio-engine');
    if (!target || !window.YT?.Player) return undefined;

    const player = new window.YT.Player(target, {
      host: 'https://www.youtube-nocookie.com',
      width: 48,
      height: 48,
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        playsinline: 1,
        rel: 0,
        origin: window.location.origin,
      },
      events: {
        onReady: () => {
          playerReadyRef.current = true;
          if (sourceTypeRef.current !== 'audio') setIsReady(true);
          const song = currentSongRef.current;
          if (song && pendingPlayRef.current) {
            pendingPlayRef.current = false;
            player.loadVideoById(getYouTubeVideoId(song.youtubeId));
          }
        },
        onStateChange: (event) => {
          if (sourceTypeRef.current !== 'youtube') return;
          const states = window.YT?.PlayerState;
          if (!states) return;
          if (event.data === states.PLAYING) {
            setIsPlaying(true);
            startProgressPolling();
          } else if (event.data === states.PAUSED) {
            setIsPlaying(false);
            stopProgressPolling();
          } else if (event.data === states.ENDED) {
            setIsPlaying(false);
            stopProgressPolling();
            playNextRef.current();
          }
        },
        onError: (event) => {
          if (sourceTypeRef.current !== 'youtube') return;
          pendingPlayRef.current = false;
          sourceTypeRef.current = null;
          currentSongRef.current = null;
          setCurrentSong(null);
          setIsPlaying(false);
          setIsReady(false);
          setProgress(0);
          setDuration(0);
          stopProgressPolling();
          const messages = {
            2: 'This YouTube video ID is invalid.',
            5: 'YouTube could not play this video in the embedded player.',
            100: 'This YouTube video is unavailable or private.',
            101: 'The owner does not allow this video to play in the app.',
            150: 'The owner does not allow this video to play in the app.',
            153: 'YouTube could not verify the app. Check the site’s embed settings.',
          };
          showError(messages[event.data] || `YouTube could not play this track (error ${event.data}).`);
        },
      },
    });
    playerRef.current = player;
    return undefined;
  }, [apiReady, showError, startProgressPolling, stopProgressPolling]);

  const togglePlay = useCallback(() => {
    if (sourceTypeRef.current === 'audio') {
      const audio = audioRef.current;
      if (!audio || !currentSongRef.current || !isOnline) return;
      if (isPlaying) audio.pause();
      else audio.play().catch(showAudioError);
      return;
    }
    const player = playerRef.current;
    if (!player || !playerReadyRef.current || !currentSongRef.current || !isOnline) return;
    if (isPlaying) player.pauseVideo();
    else player.playVideo();
  }, [isOnline, isPlaying, showAudioError]);

  const seekTo = useCallback((seconds) => {
    if (sourceTypeRef.current === 'audio') {
      const audio = audioRef.current;
      if (!audio || !Number.isFinite(seconds)) return;
      audio.currentTime = seconds;
      setProgress(seconds);
      return;
    }
    const player = playerRef.current;
    if (!player || !playerReadyRef.current || !Number.isFinite(seconds)) return;
    player.seekTo(seconds, true);
    setProgress(seconds);
  }, []);

  const stopPlayback = useCallback(() => {
    pendingPlayRef.current = false;
    sourceTypeRef.current = null;
    currentSongRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute('src');
      audioRef.current.load();
    }
    if (playerRef.current && playerReadyRef.current) {
      playerRef.current.stopVideo();
    }
    stopProgressPolling();
    setCurrentSong(null);
    setIsPlaying(false);
    setIsReady(false);
    setProgress(0);
    setDuration(0);
  }, [stopProgressPolling]);

  useEffect(() => () => {
    stopProgressPolling();
    if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current);
    if (playerRef.current) playerRef.current.destroy();
    playerRef.current = null;
    playerReadyRef.current = false;
    const slot = document.getElementById('yt-audio-engine-slot');
    if (slot) {
      const target = document.createElement('div');
      target.id = 'yt-audio-engine';
      target.className = 'pointer-events-none h-12 w-12';
      target.setAttribute('aria-label', 'YouTube audio player');
      slot.replaceChildren(target);
    }
  }, [stopProgressPolling]);

  const value = {
    currentSong,
    isPlaying,
    isReady,
    isOnline,
    progress,
    duration,
    playSong,
    togglePlay,
    seekTo,
    playNext,
  };

  return (
    <AudioPlayerContext.Provider value={value}>
      {children}
      <audio ref={audioRef} preload="none" className="hidden" aria-hidden="true" />
      <MiniPlayer
        currentSong={currentSong}
        isPlaying={isPlaying}
        isReady={isReady}
        isOnline={isOnline}
        progress={progress}
        duration={duration}
        error={error}
        togglePlay={togglePlay}
        seekTo={seekTo}
        playNext={playNext}
        stopPlayback={stopPlayback}
      />
    </AudioPlayerContext.Provider>
  );
}
