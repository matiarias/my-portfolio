import { useEffect, useRef, useState } from "react";
import { TbPlayerPause, TbPlayerPlay } from "react-icons/tb";

import { useAudio } from "@/hooks/useAudio";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

export const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";

  const total = Math.floor(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
};

export default function PlayerDeck() {
  const { audioRef, playing, toggle } = useAudio();
  const { music } = usePortfolioContent();
  const [duration, setDuration] = useState(0);
  const timeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncTime = () => {
      if (timeRef.current) timeRef.current.textContent = formatTime(audio.currentTime);
    };
    const syncDuration = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };

    audio.addEventListener("timeupdate", syncTime);
    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("durationchange", syncDuration);
    syncTime();
    syncDuration();

    return () => {
      audio.removeEventListener("timeupdate", syncTime);
      audio.removeEventListener("loadedmetadata", syncDuration);
      audio.removeEventListener("durationchange", syncDuration);
    };
  }, [audioRef]);

  return (
    <div className="player-deck" data-playing={playing}>
      <button
        type="button"
        className="player-toggle"
        onClick={() => void toggle()}
        aria-label={playing ? music.pause : music.play}
      >
        {playing ? (
          <TbPlayerPause size={26} aria-hidden="true" />
        ) : (
          <TbPlayerPlay size={26} aria-hidden="true" />
        )}
      </button>

      <div className="player-copy">
        <span className="player-eyebrow">{playing ? music.nowPlaying : music.paused}</span>
        <span className="player-track">{music.trackTitle}</span>
        <span className="player-meta">{music.trackMeta}</span>
      </div>

      <div className="player-side" aria-hidden="true">
        <span className="meter">
          <i />
          <i />
          <i />
          <i />
        </span>
        {duration > 0 && (
          <span className="player-time">
            <span ref={timeRef}>0:00</span>
            <span className="player-time-sep"> / </span>
            <span>{formatTime(duration)}</span>
          </span>
        )}
      </div>
    </div>
  );
}
