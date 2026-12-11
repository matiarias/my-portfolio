import { contactLinks } from "@/data/contactLinks";
import { useState, useRef, useEffect } from "react";
import { scroll } from "framer-motion";
import { BsGithub, BsLinkedin, BsArrowDown, BsArrowUpRight } from "react-icons/bs";
import Landscape from "@/components/Landscape";
import MusicBar from "@/components/MusicBar";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";
export default function Hero() {
  const { hero, social, role } = usePortfolioContent();
  const [playing, setPlaying] = useState(false);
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
        <p className="place">{hero.location}</p>
        <h1>Matias Arias</h1>
        <p className="role">{role}</p>
        <p className="intro">{hero.description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a className="cta" href="#experience">
            {hero.work} <BsArrowDown aria-hidden />
          </a>
          <a className="action" href="#contact">
            {hero.contactCta} <BsArrowUpRight aria-hidden />
          </a>
        </div>
        <div className="mt-7 flex items-center gap-4">
          <a className="social" href={contactLinks.github} aria-label={social.github}>
            <BsGithub />
          </a>
          <a className="social" href={contactLinks.linkedin} aria-label={social.linkedin}>
            <BsLinkedin />
          </a>
          <div className="border-l border-lake-muted/25 pl-5">
            <MusicBar isPlaying={playing} onChange={setPlaying} />
          </div>
        </div>
      </div>
    </section>
  );
}
