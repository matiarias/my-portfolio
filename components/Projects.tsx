import Image from "next/image";
import { useRouter } from "next/router";
import { useState } from "react";
import { BsArrowUpRight, BsGithub, BsGrid3X3Gap, BsListUl } from "react-icons/bs";

import TitleSections from "@/components/TitleSections";
import { projects } from "@/data/projectsData";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";

type ProjectView = "grid" | "list";

export default function Projects() {
  const { projects: copy } = usePortfolioContent();
  const locale = useRouter().locale === "en" ? "en" : "es";
  const [view, setView] = useState<ProjectView>("grid");

  return (
    <section tabIndex={-1} id="projects" className="section-shell">
      <TitleSections title={copy.title} />

      <div className="projects-toolbar">
        <div role="group" aria-label={copy.viewLabel} className="view-toggle">
          <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}>
            <BsGrid3X3Gap aria-hidden="true" />
            {copy.viewGrid}
          </button>
          <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>
            <BsListUl aria-hidden="true" />
            {copy.viewList}
          </button>
        </div>
      </div>

      <div className={`projects-grid${view === "list" ? " is-list" : ""}`}>
        {projects.map((project, index) => {
          const { title, description } = copy.items[project.id];
          const number = String(index + 1).padStart(2, "0");
          const image = typeof project.image === "string" ? project.image : project.image[locale];
          const deployHref =
            project.links.deploy.url + (project.links.deploy.localized ? locale : "");
          const chips = (
            <ul className="chips project-chips" aria-label={copy.technologiesLabel}>
              {project.technologies.map((technology) => (
                <li className="chip" key={technology.id}>
                  {technology.title}
                </li>
              ))}
            </ul>
          );
          const links = (
            <div className="project-links">
              <a
                className="action"
                href={project.links.github.url}
                target="_blank"
                rel="noreferrer"
              >
                <BsGithub aria-hidden="true" />
                {copy.githubLabel}
                <span className="sr-only"> – {title}</span>
              </a>
              <a
                className="action project-deploy"
                href={deployHref}
                target="_blank"
                rel="noreferrer"
              >
                {copy.deployLabel}
                <span className="sr-only"> – {title}</span>
                <BsArrowUpRight aria-hidden="true" />
              </a>
            </div>
          );

          if (view === "list") {
            return (
              <article
                tabIndex={-1}
                id={`project-${project.id}`}
                key={project.id}
                className="project project-row"
              >
                <span className="project-index" aria-hidden="true">
                  {number}
                </span>
                <div className="project-row-main">
                  <div className="project-head">
                    <h3>{title}</h3>
                    {project.featured && (
                      <span className="project-label">{copy.featuredLabel}</span>
                    )}
                  </div>
                  <p className="project-desc">{description}</p>
                  {chips}
                </div>
                {links}
              </article>
            );
          }

          return (
            <article
              tabIndex={-1}
              id={`project-${project.id}`}
              key={project.id}
              className={`panel project${project.featured ? " project-featured" : ""}`}
            >
              <div className="project-media">
                <Image
                  fill
                  className={
                    project.featured ? "object-cover object-left-top" : "object-cover object-top"
                  }
                  src={image}
                  alt=""
                  sizes={
                    project.featured
                      ? "(max-width: 1023px) 100vw, (max-width: 1152px) 56vw, 600px"
                      : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, (max-width: 1152px) 33vw, 360px"
                  }
                />
                {project.mobileImage && (
                  <Image
                    width={100}
                    height={200}
                    className="project-mobile"
                    src={project.mobileImage}
                    alt=""
                  />
                )}
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span className="project-index" aria-hidden="true">
                    {number}
                  </span>
                  {project.featured && <span className="project-label">{copy.featuredLabel}</span>}
                </div>
                <h3>{title}</h3>
                <p className="project-desc">{description}</p>
                {chips}
                {links}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
