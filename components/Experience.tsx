import { BsChevronDown } from "react-icons/bs";
import TitleSections from "@/components/TitleSections";
import { workExperience } from "@/data/experienceData";
import { usePortfolioContent } from "@/hooks/usePortfolioContent";
const companies = new Map<string, typeof workExperience>();
for (const job of workExperience) {
  const jobs = companies.get(job.company);
  if (jobs) jobs.push(job);
  else companies.set(job.company, [job]);
}
const groupedJobs = Array.from(companies);
export default function Experience() {
  const { experience } = usePortfolioContent();
  return (
    <section tabIndex={-1} className="section-shell" id="experience">
      <TitleSections title={experience.title} />
      <div className="space-y-6">
        {groupedJobs.map(([company, jobs]) => (
          <article className="panel p-6 md:p-9" key={company}>
            <h3 className="text-2xl md:text-3xl">{company}</h3>
            {jobs.map((job) => {
              const { position, startDate, endDate, highlights } = experience.items[job.id];
              const visible = 2;
              return (
                <div
                  key={job.id}
                  className="mt-6 grid gap-4 border-t border-lake-muted/15 pt-6 md:grid-cols-[1fr_2.5fr]"
                >
                  <div>
                    <h4 className="subtitle">{position}</h4>
                    <p className="text-sm tracking-wider text-lake-muted">
                      {startDate} – {endDate}
                    </p>
                  </div>
                  <div>
                    <ul className="copy list-disc pl-5 space-y-3 marker:text-lake-mist">
                      {highlights.slice(0, visible).map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    {highlights.length > visible && (
                      <details className="mt-2">
                        <summary className="cursor-pointer w-fit py-3 font-bold text-lake-peach">
                          {experience.more} ({highlights.length - visible}){" "}
                          <BsChevronDown aria-hidden />
                        </summary>
                        <ul className="copy list-disc pl-5 space-y-3">
                          {highlights.slice(visible).map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                    <p className="mt-4 text-lake-muted text-sm leading-6">
                      {job.skills.map((s) => s.skillJob).join(" · ")}
                    </p>
                  </div>
                </div>
              );
            })}
          </article>
        ))}
      </div>
    </section>
  );
}
