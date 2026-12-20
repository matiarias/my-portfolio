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

      <div className="timeline">
        {groupedJobs.map(([company, jobs]) => (
          <article className="timeline-company" key={company}>
            <div className="timeline-company-head">
              <span className="timeline-node" aria-hidden="true" />
              <h3>{company}</h3>
            </div>

            <div className="timeline-roles">
              {jobs.map((job) => {
                const { position, startDate, endDate, highlights } = experience.items[job.id];

                return (
                  <div className="timeline-role" key={job.id}>
                    <div className="timeline-role-head">
                      <h4 className="subtitle">{position}</h4>
                      <p className="timeline-dates">
                        <span>{startDate}</span>
                        <span aria-hidden="true">–</span>
                        <span>{endDate}</span>
                      </p>
                    </div>

                    <ul className="highlights">
                      {highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>

                    <ul className="chips" aria-label={experience.technologiesLabel}>
                      {job.skills.map((skill) => (
                        <li className="chip" key={skill.id}>
                          {skill.skillJob}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
