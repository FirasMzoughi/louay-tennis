import type { Metadata } from "next";
import { PageHead, Section } from "../blocks";
import { bio, certifications, coach, education, experience, languages, objective, skills } from "../site";

export const metadata: Metadata = { title: "About the coach | Louay Mzoughi" };

export default function Coach() {
  return (
    <main>
      <PageHead kicker="The coach" title="About Louay" text={coach.role + " in " + coach.location + "."} />

      <section className="block wrap coach-intro">
        <div className="coach-portrait">
          <img src="/photos/about.jpg" alt="Louay Mzoughi on court" loading="lazy" />
        </div>
        <div>
          {bio.map((p) => <p key={p.slice(0, 20)} className="bio-p">{p}</p>)}
          <p className="objective">{objective}</p>
        </div>
      </section>

      <Section title="Experience">
        <div className="timeline">
          {experience.map((job) => (
            <article key={job.place} className="job">
              <div className="job-head">
                <h3>{job.role}</h3>
                {"period" in job && job.period && <span className="job-period">{job.period}</span>}
              </div>
              <p className="job-place">{job.place}</p>
              <ul className="ticks">
                {job.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section title="Certifications & education">
        <div className="two-col">
          <ul className="ticks big">
            {certifications.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <ul className="plain">
            {education.map((e) => (
              <li key={e.title}><strong>{e.title}</strong><span>{e.place}</span></li>
            ))}
          </ul>
        </div>
      </Section>

      <Section title="Skills & languages">
        <div className="two-col">
          <ul className="chips">
            {skills.map((sk) => <li key={sk}>{sk}</li>)}
          </ul>
          <ul className="plain">
            {languages.map((l) => (
              <li key={l.name}><strong>{l.name}</strong><span>{l.level}</span></li>
            ))}
          </ul>
        </div>
      </Section>
    </main>
  );
}
