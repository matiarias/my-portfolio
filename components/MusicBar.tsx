import { useRef, useState } from "react";
import { TbPlayerPause, TbPlayerPlay } from "react-icons/tb";

import { usePortfolioContent } from "@/hooks/usePortfolioContent";

const MusicBar = ({
  isPlaying,
  onChange,
}: {
  isPlaying: boolean;
  onChange: (playing: boolean) => void;
}) => {
  const [playbackError, setPlaybackError] = useState("");
  const refMusic = useRef<HTMLAudioElement>(null);
  const content = usePortfolioContent();

  const handleClick = async () => {
    const audio = refMusic.current;

    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      try {
        setPlaybackError("");
        await audio.play();
      } catch {
        onChange(false);
        setPlaybackError(content.music.error);
      }
    }
  };

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={handleClick}
        className="music-control"
        aria-label={isPlaying ? content.music.pause : content.music.play}
        aria-pressed={isPlaying}
        aria-describedby={playbackError ? "music-status" : undefined}
        title={playbackError || undefined}
      >
        {isPlaying ? (
          <TbPlayerPause size={24} aria-hidden="true" />
        ) : (
          <TbPlayerPlay size={24} aria-hidden="true" />
        )}

        <span className="meter" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
      <audio
        ref={refMusic}
        loop
        preload="none"
        src="/assets/audio/retro-evenings.mp3"
        onPlaying={() => {
          onChange(true);
        }}
        onPause={() => {
          onChange(false);
        }}
        onError={() => {
          setPlaybackError(content.music.error);
          onChange(false);
        }}
      />
      <span
        id="music-status"
        role="status"
        aria-live="polite"
        className={
          playbackError
            ? "absolute bottom-full right-0 mb-2 w-48 z-10 rounded bg-lake-surface px-3 py-2 text-xs text-lake-ivory"
            : "sr-only"
        }
      >
        {playbackError}
      </span>
    </div>
  );
};

export default MusicBar;
