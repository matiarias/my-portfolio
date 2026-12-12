import { useEffect, useRef } from "react";
import { BsArrowDown } from "react-icons/bs";
import TitleSections from "@/components/TitleSections";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

export default function About() {
  const { about } = usePortfolioContent();
  const { agents } = about;
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = section.current;
    if (
      !el ||
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add("in-view");
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <section tabIndex={-1} id="about" ref={section} className="section-shell">
      <TitleSections title={about.title} />
      <div className="about-grid">
        <div className="space-y-5">
          {about.description.map((p) => (
            <p
              className="copy first:text-2xl first:text-lake-ivory md:first:text-[1.65rem] md:first:leading-snug"
              key={p}
            >
              {p}
            </p>
          ))}
        </div>
        <div className="space-y-6">
          {about.highlights.map((h) => (
            <div key={h.title}>
              <h3 className="subtitle">{h.title}</h3>
              <p className="copy">{h.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-9 border-t border-lake-muted/20 pt-8">
        <h3 className="subtitle">{agents.title}</h3>
        <div className="about-grid">
          <div className="space-y-4">
            <p className="copy">{agents.workflow}</p>
            <p className="copy">{agents.context}</p>
          </div>
          <div>
            <p className="copy">{agents.example}</p>
            <a className="action mt-2 text-lake-peach" href="#project-1">
              {agents.link}
              <BsArrowDown aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
