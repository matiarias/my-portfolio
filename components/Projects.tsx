import Image from "next/image";
import { BsGithub, BsArrowUpRight } from "react-icons/bs";
import { useRouter } from "next/router";
import TitleSections from "@/components/TitleSections";
import { projects } from "@/data/projectsData";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";
export default function Projects() {
  const { projects: copy } = usePortfolioContent();
  const locale = useRouter().locale === "en" ? "en" : "es";
  return (
    <section tabIndex={-1} id="projects" className="section-shell">
      <TitleSections title={copy.title} />
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => {
          const { title, description } = copy.items[project.id];
          const {
            featured,
            image,
            links: { deploy },
          } = project;
          return (
            <article
              tabIndex={-1}
              id={"project-" + project.id}
              key={project.id}
              className={`panel project flex flex-col ${featured ? "md:col-span-2 lg:grid lg:grid-cols-[56%_1fr]" : ""}`}
            >
              <div
                className={`relative aspect-video overflow-hidden project-preview ${featured ? "lg:aspect-auto lg:rounded-l-[19px] lg:rounded-tr-none" : ""}`}
              >
                <Image
                  fill
                  className={featured ? "object-cover object-left-top" : "object-cover object-top"}
                  src={typeof image === "string" ? image : image[locale]}
                  alt=""
                  sizes={
                    featured
                      ? "(max-width:1023px) 100vw, (max-width:1152px) 56vw, 610px"
                      : "(max-width:768px) 100vw, (max-width:1152px) 50vw, 524px"
                  }
                />
                {project.mobileImage && (
                  <Image
                    width={100}
                    height={200}
                    className="absolute bottom-0 right-[5%] w-[21%] rounded-t-lg border-2 border-lake-muted/50"
                    src={project.mobileImage}
                    alt=""
                  />
                )}
              </div>
              <div
                className={`p-6 flex flex-1 flex-col ${featured ? "lg:p-8 lg:justify-center" : ""}`}
              >
                <h3 className={featured ? "text-2xl lg:text-[2rem] lg:leading-tight" : "text-2xl"}>
                  {title}
                </h3>
                <p className="mt-3 text-lake-muted leading-relaxed">{description}</p>
                <p className="mt-4 mb-5 text-sm text-lake-mist">
                  {project.technologies.map((t) => t.title).join(" · ")}
                </p>
                <div className="mt-auto flex flex-wrap justify-between gap-2 border-t border-lake-muted/15 pt-3">
                  <a
                    className="action"
                    href={project.links.github.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <BsGithub aria-hidden />
                    {copy.githubLabel}
                    <span className="sr-only"> – {title}</span>
                  </a>
                  <a
                    className="action text-lake-peach"
                    href={deploy.url + (deploy.localized ? locale : "")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {copy.deployLabel}
                    <span className="sr-only"> – {title}</span>
                    <BsArrowUpRight aria-hidden />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
