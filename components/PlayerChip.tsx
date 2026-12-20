import { TbPlayerPause, TbPlayerPlay } from "react-icons/tb";

import { useAudio } from "@/hooks/useAudio";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

export default function PlayerChip({ variant = "nav" }: { variant?: "nav" | "drawer" }) {
  const { playing, toggle } = useAudio();
  const { music } = usePortfolioContent();

  return (
    <button
      type="button"
      className={variant === "drawer" ? "player-chip player-chip-drawer" : "player-chip"}
      data-playing={playing}
      onClick={() => void toggle()}
      aria-label={playing ? music.pause : music.play}
    >
      {playing ? (
        <TbPlayerPause size={20} aria-hidden="true" />
      ) : (
        <TbPlayerPlay size={20} aria-hidden="true" />
      )}

      <span className="meter" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>

      <span className="player-chip-copy" aria-hidden="true">
        {variant === "drawer" && <small>{playing ? music.nowPlaying : music.paused}</small>}
        <strong>{music.trackTitle}</strong>
      </span>
    </button>
  );
}
