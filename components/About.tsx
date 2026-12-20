import { BsArrowDown } from "react-icons/bs";

import Reveal from "@/components/Reveal";
import TitleSections from "@/components/TitleSections";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

export default function About() {
  const { about } = usePortfolioContent();
  const { agents, facts } = about;
  const factsList = [
    { label: facts.baseLabel, value: facts.base },
    { label: facts.availabilityLabel, value: facts.availability },
    { label: facts.focusLabel, value: facts.focus },
  ];

  return (
    <section tabIndex={-1} id="about" className="section-shell">
      <TitleSections title={about.title} />

      <Reveal className="about-lead">
        <div className="space-y-5">
          {about.description.map((p, index) => (
            <p className={index === 0 ? "about-lead-copy" : "copy about-body"} key={p}>
              {p}
            </p>
          ))}
        </div>

        <dl className="about-facts">
          {factsList.map(({ label, value }) => (
            <div className="fact" key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="about-highlights">
        {about.highlights.map((highlight, index) => (
          <div className="about-highlight" key={highlight.title}>
            <span className="about-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="subtitle">{highlight.title}</h3>
            <p className="copy">{highlight.description}</p>
          </div>
        ))}
      </Reveal>

      <Reveal className="agents-block" delay={80}>
        <h3 className="agents-title">{agents.title}</h3>

        <div className="agents-grid">
          <div className="space-y-4">
            <p className="copy">{agents.workflow}</p>
            <p className="copy">{agents.context}</p>
          </div>
          <div>
            <p className="copy">{agents.example}</p>
            <a className="action agents-link" href="#project-1">
              {agents.link}
              <BsArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="agents-toolbox">
          <div>
            <h4 className="agents-label">{agents.toolsLabel}</h4>
            <ul className="chips" aria-label={agents.toolsLabel}>
              {agents.tools.map((tool) => (
                <li className="chip" key={tool}>
                  {tool}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="agents-label">{agents.stepsLabel}</h4>
            <ol className="agents-steps">
              {agents.steps.map((step, index) => (
                <li key={step}>
                  <span className="agent-step-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                  {index < agents.steps.length - 1 && (
                    <span className="agent-step-arrow" aria-hidden="true">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
