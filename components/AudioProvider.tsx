import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";

import { AudioPlayerContext } from "@/hooks/useAudio";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

const TRACK_TITLE = "Retro Evenings";
const TRACK_ARTIST = "Matias Arias";
const TRACK_ALBUM = "Punta Negra LOFI";
const TRACK_SRC = "/assets/audio/retro-evenings.mp3";
const FRAME_INTERVAL = 48;

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

interface AnalyserGraph {
  context: AudioContext;
  analyser: AnalyserNode;
}

export default function AudioProvider({ children }: { children: ReactNode }) {
  const content = usePortfolioContent();
  const audioRef = useRef<HTMLAudioElement>(null);
  const graphRef = useRef<AnalyserGraph | null>(null);
  const frameRef = useRef(0);
  const lastFrameRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const error = failed ? content.music.error : "";

  const stopLevel = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    document.documentElement.style.setProperty("--audio-level", "0");
  }, []);

  const ensureAnalyser = useCallback(() => {
    if (graphRef.current) {
      void graphRef.current.context.resume();
      return;
    }

    const audio = audioRef.current;
    if (!audio || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const Context = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
    if (!Context) return;

    try {
      const context = new Context();
      const source = context.createMediaElementSource(audio);
      const analyser = context.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.82;
      source.connect(analyser);
      analyser.connect(context.destination);
      graphRef.current = { context, analyser };
      void context.resume();
    } catch {
      graphRef.current = null;
    }
  }, []);

  const startLevel = useCallback(() => {
    const graph = graphRef.current;
    if (!graph) return;

    void graph.context.resume();
    const data = new Uint8Array(graph.analyser.fftSize);

    const loop = (now: number) => {
      frameRef.current = requestAnimationFrame(loop);
      if (now - lastFrameRef.current < FRAME_INTERVAL) return;
      lastFrameRef.current = now;

      graph.analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (const sample of data) {
        const value = (sample - 128) / 128;
        sum += value * value;
      }
      const level = Math.min(1, Math.sqrt(sum / data.length) * 3.4);
      document.documentElement.style.setProperty("--audio-level", level.toFixed(3));
    };

    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(loop);
  }, []);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    ensureAnalyser();
    setFailed(false);

    try {
      await audio.play();
    } catch {
      setFailed(true);
      setPlaying(false);
    }
  }, [ensureAnalyser]);

  useEffect(() => {
    if (!playing) {
      stopLevel();
      return;
    }

    startLevel();
    return () => {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    };
  }, [playing, startLevel, stopLevel]);

  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) return;

    const audio = audioRef.current;
    const session = navigator.mediaSession;

    try {
      session.metadata = new MediaMetadata({
        title: TRACK_TITLE,
        artist: TRACK_ARTIST,
        album: TRACK_ALBUM,
        artwork: [{ src: "/assets/andes-small.webp", type: "image/webp" }],
      });
      session.setActionHandler("play", () => {
        void audio?.play().catch(() => setFailed(true));
      });
      session.setActionHandler("pause", () => {
        audio?.pause();
      });
    } catch {
      // Media Session is optional; playback still works without it.
    }

    return () => {
      try {
        session.setActionHandler("play", null);
        session.setActionHandler("pause", null);
      } catch {
        // Ignore browsers that reject clearing unsupported handlers.
      }
    };
  }, []);

  useEffect(
    () => () => {
      cancelAnimationFrame(frameRef.current);
      document.documentElement.style.removeProperty("--audio-level");
    },
    [],
  );

  const value = useMemo(() => ({ playing, error, toggle, audioRef }), [playing, error, toggle]);

  return (
    <AudioPlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        loop
        preload="none"
        src={TRACK_SRC}
        onPlay={() => {
          setPlaying(true);
        }}
        onPause={() => {
          setPlaying(false);
        }}
        onEnded={() => {
          setPlaying(false);
        }}
        onError={() => {
          setFailed(true);
          setPlaying(false);
        }}
      />
      <span
        id="audio-status"
        role="status"
        aria-live="polite"
        className={error ? "audio-status" : "sr-only"}
      >
        {error}
      </span>
    </AudioPlayerContext.Provider>
  );
}
