import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  useCallback,
} from "react";

const AudioPlayerContext = createContext({
  currentSong: null,
  isPlaying: false,
  isReady: false,
  isOnline: false,
  progress: 0,
  duration: 0,
  playSong: () => {},
  togglePlay: () => {},
  seekTo: () => {},
  playNext: () => {},
});

export const useAudioPlayer = () => useContext(AudioPlayerContext);

export const AudioPlayerProvider = ({ children }) => {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const playerRefs = useRef({});
  const playerIntervals = useRef({});
  const ytScriptLoaded = useRef(false);

  // Load YouTube iframe API async
  useEffect(() => {
    if (ytScriptLoaded.current) return;
    if (navigator.onLine) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube-nocookie.com/iframe_api";
      tag.async = true;
      const firstScript = document.getElementsByTagName("script")[0];
      firstScript.parentNode.insertBefore(tag, firstScript);
      ytScriptLoaded.current = true;
    }
  }, []);

  // Online/offline listeners
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Play song - creates YT.Player instance
  const playSong = useCallback((song) => {
    if (!song.youtubeId) {
      setCurrentSong(null);
      setIsPlaying(false);
      return;
    }
    if (playerRefs.current[song.id]) {
      try {
        playerRefs.current[song.id].stopVideo();
      } catch (e) {}
    }
    const playerDiv = document.getElementById(`yt-player-${song.id}`);
    if (playerDiv && window.YT && window.YT.Player) {
      const player = new window.YT.Player(`yt-player-${song.id}`, {
        host: "https://www.youtube-nocookie.com",
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: () => {
            setIsReady(true);
            setIsPlaying(true);
            startProgressPolling(player, song.id);
          },
          onStateChange: (event) => {
            handleStateChange(event, song.id);
          },
          onError: (event) => {
            handleError(event, song.id);
          },
        },
      });
      playerRefs.current[song.id] = player;
    }
    setCurrentSong(song);
  }, []);

  // Handle state changes
  const handleStateChange = useCallback((event, songId) => {
    if (event.data === YT.PlayerState.ENDED) playNext();
    else if (event.data === YT.PlayerState.PLAYING) setIsPlaying(true);
    else if (event.data === YT.PlayerState.PAUSED) setIsPlaying(false);
  }, []);

  // Handle errors
  const handleError = useCallback((event, songId) => {
    console.error("YouTube player error:", event.data);
    setCurrentSong(null);
    setIsPlaying(false);
  }, []);

  // Poll progress
  const startProgressPolling = useCallback((player, songId) => {
    if (playerIntervals.current[songId])
      clearInterval(playerIntervals.current[songId]);
    playerIntervals.current[songId] = setInterval(() => {
      try {
        const p = playerRefs.current[songId];
        if (!p) return;
        setProgress(p.getCurrentTime());
        setDuration(p.getDuration());
      } catch (e) {}
    }, 500);
  }, []);

  // Toggle play/pause
  const togglePlay = useCallback(() => {
    if (!currentSong || !playerRefs.current[currentSong.id]) return;
    const player = playerRefs.current[currentSong.id];
    isPlaying ? player.pauseVideo() : player.playVideo();
  }, [isPlaying, currentSong]);

  // Seek to time
  const seekTo = useCallback(
    (seconds) => {
      if (!playerRefs.current[currentSong.id]) return;
      playerRefs.current[currentSong.id].seekTo(seconds, true);
    },
    [currentSong],
  );

  // Play next
  const playNext = useCallback(() => {
    window.dispatchEvent(new CustomEvent("yt-play-next"));
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      Object.keys(playerIntervals.current).forEach((key) =>
        clearInterval(playerIntervals.current[key]),
      );
      playerIntervals.current = {};
      Object.keys(playerRefs.current).forEach((key) => {
        try {
          playerRefs.current[key].stopVideo();
        } catch (e) {}
      });
      playerRefs.current = {};
    };
  }, []);

  // Online/offline listeners
  useEffect(() => {
    return () => {
      window.removeEventListener("online", () => setIsOnline(true));
      window.removeEventListener("offline", () => setIsOnline(false));
    };
  }, []);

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
    </AudioPlayerContext.Provider>
  );
};