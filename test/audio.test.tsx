import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import AudioProvider from "@/components/AudioProvider";
import PlayerChip from "@/components/PlayerChip";
import PlayerDeck, { formatTime } from "@/components/PlayerDeck";
import { useAudio } from "@/hooks/useAudio";
import { portfolioContent } from "@/data/portfolioContent";

vi.mock("next/router", () => ({ useRouter: () => ({ locale: "es" }) }));

const { music } = portfolioContent.es;
let paused = true;
let media: {
  play: ReturnType<typeof vi.spyOn>;
  pause: ReturnType<typeof vi.spyOn>;
  paused: ReturnType<typeof vi.spyOn>;
  matchMedia: ReturnType<typeof vi.fn>;
};

beforeEach(() => {
  paused = true;
  const matchMedia = vi.fn().mockReturnValue({ matches: false });
  vi.stubGlobal("matchMedia", matchMedia);
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: matchMedia,
  });
  media = {
    play: vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (
      this: HTMLMediaElement,
    ) {
      paused = false;
      this.dispatchEvent(new Event("play"));
      return Promise.resolve();
    }),
    pause: vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(function (
      this: HTMLMediaElement,
    ) {
      paused = true;
      this.dispatchEvent(new Event("pause"));
    }),
    paused: vi.spyOn(HTMLMediaElement.prototype, "paused", "get").mockImplementation(() => paused),
    matchMedia,
  };
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("formatTime", () => {
  test("formats durations as m:ss", () => {
    expect(formatTime(0)).toBe("0:00");
    expect(formatTime(65.9)).toBe("1:05");
    expect(formatTime(600)).toBe("10:00");
    expect(formatTime(-4)).toBe("0:00");
    expect(formatTime(Number.NaN)).toBe("0:00");
  });
});

test("a single provider drives the deck and both chips", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <AudioProvider>
      <PlayerDeck />
      <PlayerChip />
      <PlayerChip variant="drawer" />
    </AudioProvider>,
  );

  expect(container.querySelectorAll("audio")).toHaveLength(1);
  expect(container.querySelector("audio")).toHaveAttribute("loop");
  expect(container.querySelector("audio")).toHaveAttribute("preload", "none");

  const controls = screen.getAllByRole("button", { name: music.play });
  expect(controls).toHaveLength(3);

  await user.click(controls[0]);
  expect(media.play).toHaveBeenCalledTimes(1);
  expect(media.matchMedia).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)");
  const pauseButtons = screen.getAllByRole("button", { name: music.pause });
  expect(pauseButtons).toHaveLength(3);
  for (const button of pauseButtons) {
    expect(button.closest("[data-playing]")).toHaveAttribute("data-playing", "true");
  }
  expect(screen.queryByRole("button", { name: music.play })).toBeNull();

  await user.click(pauseButtons[2]);
  expect(media.pause).toHaveBeenCalledTimes(1);
  expect(screen.getAllByRole("button", { name: music.play })).toHaveLength(3);
  expect(container.querySelector(".player-deck")).toHaveAttribute("data-playing", "false");
});

test("playback errors are announced and reset the controls", async () => {
  media.play.mockImplementationOnce(function (this: HTMLMediaElement) {
    this.dispatchEvent(new Event("error"));
    return Promise.reject(new Error("autoplay blocked"));
  });
  const user = userEvent.setup();
  render(
    <AudioProvider>
      <PlayerDeck />
    </AudioProvider>,
  );

  await user.click(screen.getByRole("button", { name: music.play }));
  expect(await screen.findByText(music.error)).toHaveAttribute("role", "status");
  expect(screen.getByRole("button", { name: music.play })).toBeVisible();
  expect(document.documentElement.style.getPropertyValue("--audio-level")).toBe("0");
});

test("deck ridge follows playback progress", () => {
  const { container } = render(
    <AudioProvider>
      <PlayerDeck />
    </AudioProvider>,
  );
  const audio = container.querySelector("audio")!;
  const clip = container.querySelector("#player-ridge-clip rect")!;

  Object.defineProperty(audio, "duration", { configurable: true, value: 200 });
  Object.defineProperty(audio, "currentTime", {
    configurable: true,
    writable: true,
    value: 50,
  });
  audio.dispatchEvent(new Event("timeupdate"));
  expect(clip).toHaveAttribute("width", "60");

  audio.currentTime = 200;
  audio.dispatchEvent(new Event("timeupdate"));
  expect(clip).toHaveAttribute("width", "240");

  audio.currentTime = 0;
  audio.dispatchEvent(new Event("emptied"));
  expect(clip).toHaveAttribute("width", "0");
});

test("audio events update the shared playing state", () => {
  const { container } = render(
    <AudioProvider>
      <PlayerChip />
    </AudioProvider>,
  );
  const audio = container.querySelector("audio")!;

  fireEvent.play(audio);
  expect(
    screen.getByRole("button", { name: music.pause }).closest("[data-playing]"),
  ).toHaveAttribute("data-playing", "true");

  fireEvent.pause(audio);
  expect(
    screen.getByRole("button", { name: music.play }).closest("[data-playing]"),
  ).toHaveAttribute("data-playing", "false");

  fireEvent.error(audio);
  expect(screen.getByRole("status")).toHaveTextContent(music.error);
});

test("useAudio requires a provider", () => {
  const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
  function Probe() {
    useAudio();
    return null;
  }
  expect(() => render(<Probe />)).toThrow("useAudio must be used within AudioProvider");
  consoleError.mockRestore();
});
