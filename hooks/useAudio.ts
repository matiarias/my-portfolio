import { createContext, useContext } from "react";
import type { RefObject } from "react";

export interface AudioPlayerValue {
  playing: boolean;
  error: string;
  toggle: () => Promise<void>;
  audioRef: RefObject<HTMLAudioElement | null>;
}

export const AudioPlayerContext = createContext<AudioPlayerValue | null>(null);

export const useAudio = () => {
  const context = useContext(AudioPlayerContext);

  if (!context) throw new Error("useAudio must be used within AudioProvider");

  return context;
};
