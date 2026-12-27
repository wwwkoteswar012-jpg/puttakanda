import { useEffect, useRef, useState } from 'react';
import { DEFAULT_MUSIC_VOLUME } from '../data/chapters';

/**
 * Floating instrumental background music control.
 * Never autoplays; starts only on user click; hides gracefully if audio is missing.
 */
export function MusicControl() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = DEFAULT_MUSIC_VOLUME;
    }
  }, []);

  if (!isAvailable) {
    return null;
  }

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio || audio.error) {
      setIsAvailable(false);
      return;
    }

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        if (audio.error || audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
          setIsAvailable(false);
        } else {
          setIsPlaying(false);
        }
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div id="music-control-wrap" className="music-control-wrap">
      <audio
        ref={audioRef}
        id="bg-music-audio"
        preload="metadata"
        loop
        onError={() => setIsAvailable(false)}
      >
        <source
          src="/assets/music/friendship-theme.wav"
          type="audio/wav"
          onError={() => setIsAvailable(false)}
        />
      </audio>
      <button
        type="button"
        id="music-toggle-btn"
        className="music-toggle-btn focus-ring"
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? 'Pause gentle instrumental background music'
            : 'Play gentle instrumental background music'
        }
        title="Play gentle friendship music"
        onClick={handleToggle}
      >
        <img src="/assets/icons/music-note.svg" alt="" className="w-6 h-6 shrink-0" aria-hidden="true" />
        <span id="music-status-label" className="text-xs sm:text-sm font-medium">
          {isPlaying ? 'Music: On' : 'Music: Off'}
        </span>
      </button>
    </div>
  );
}
