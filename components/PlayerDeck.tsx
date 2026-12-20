import { useEffect, useRef, useState } from "react";
import { TbPlayerPause, TbPlayerPlay } from "react-icons/tb";

import { useAudio } from "@/hooks/useAudio";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

const TRACK_RIDGE =
  "M0 4.6 L12 4.1 L24 2.7 L36 3.7 L50 1.6 L62 3.3 L76 2.5 L90 4.2 L104 3.5 L118 1.2 L132 3.6 L146 2.9 L160 4.4 L174 3.4 L188 1.7 L202 3.9 L216 3 L228 4.5 L240 4.2";
const TRACK_RIDGE_WIDTH = 240;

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
  const ridgeClipRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncTime = () => {
      if (timeRef.current) timeRef.current.textContent = formatTime(audio.currentTime);

      const progress =
        Number.isFinite(audio.duration) && audio.duration > 0
          ? Math.min(1, Math.max(0, audio.currentTime / audio.duration))
          : 0;
      ridgeClipRef.current?.setAttribute("width", String(progress * TRACK_RIDGE_WIDTH));
    };
    const syncDuration = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };

    audio.addEventListener("timeupdate", syncTime);
    audio.addEventListener("seeked", syncTime);
    audio.addEventListener("emptied", syncTime);
    audio.addEventListener("loadedmetadata", syncDuration);
    audio.addEventListener("durationchange", syncDuration);
    syncTime();
    syncDuration();

    return () => {
      audio.removeEventListener("timeupdate", syncTime);
      audio.removeEventListener("seeked", syncTime);
      audio.removeEventListener("emptied", syncTime);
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

      <svg
        className="player-ridge"
        viewBox="0 0 240 6"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id="player-ridge-clip" clipPathUnits="userSpaceOnUse">
            <rect ref={ridgeClipRef} x="0" y="0" width="0" height="6" />
          </clipPath>
        </defs>
        <path className="player-ridge-track" d={TRACK_RIDGE} />
        <path className="player-ridge-fill" d={TRACK_RIDGE} clipPath="url(#player-ridge-clip)" />
      </svg>
    </div>
  );
}
