import { useEffect, useRef } from "react";
import { scroll } from "framer-motion";
import { useRouter } from "next/router";
import { BsArrowDown, BsArrowUpRight, BsEnvelope, BsGithub, BsLinkedin } from "react-icons/bs";

import Landscape from "@/components/Landscape";
import PlayerDeck from "@/components/PlayerDeck";
import { contactLinks } from "@/data/contactLinks";
import { useAudio } from "@/hooks/useAudio";
import { useLocalTime } from "@/hooks/useLocalTime";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

export default function Hero() {
  const { hero, social, role } = usePortfolioContent();
  const { playing } = useAudio();
  const locale = useRouter().locale === "en" ? "en" : "es";
  const localTime = useLocalTime(locale);
  const target = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = target.current;
    if (!hero) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const sync = () => {
      stop?.();
      if (media.matches) {
        hero.style.removeProperty("--depth");
        return;
      }
      stop = scroll((progress: number) => hero.style.setProperty("--depth", progress * 26 + "px"), {
        target: hero,
        offset: ["start start", "end start"],
      });
    };
    sync();
    media.addEventListener("change", sync);
    return () => {
      stop?.();
      media.removeEventListener("change", sync);
    };
  }, []);

  return (
    <section id="home" tabIndex={-1} ref={target} className="hero">
      <Landscape playing={playing} />
      <div className="section-shell relative hero-copy">
        <div className="hero-topline">
          <p className="place">{hero.location}</p>
          {localTime && (
            <p className="hero-time">
              <span aria-hidden="true">·</span>
              <span className="sr-only">{hero.localTimeLabel}: </span>
              <span>{localTime}</span>
            </p>
          )}
          <p className="availability">
            <span className="availability-dot" aria-hidden="true" />
            {hero.availability}
          </p>
        </div>

        <h1>Matias Arias</h1>
        <p className="role">{role}</p>
        <p className="intro">{hero.description}</p>

        <div className="hero-actions">
          <a className="cta" href="#experience">
            {hero.work} <BsArrowDown aria-hidden="true" />
          </a>
          <a className="action" href="#contact">
            {hero.contactCta} <BsArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="hero-console">
          <a
            className="social"
            href={contactLinks.github}
            aria-label={social.github}
            target="_blank"
            rel="noreferrer"
          >
            <BsGithub aria-hidden="true" />
          </a>
          <a
            className="social"
            href={contactLinks.linkedin}
            aria-label={social.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <BsLinkedin aria-hidden="true" />
          </a>
          <a className="social" href={contactLinks.email} aria-label={social.email}>
            <BsEnvelope aria-hidden="true" />
          </a>
          <span className="hero-console-rule" aria-hidden="true" />
          <PlayerDeck />
        </div>
      </div>
    </section>
  );
}
