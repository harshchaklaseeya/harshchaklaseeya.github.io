import {
  EMAIL,
  FULL_NAME,
  LOCATION,
  PHONE,
  ROLE,
  about,
  education,
  experience,
  productsWorkedOn,
  resumeProjects,
  resumeSkills,
} from "@/data/portfolio";

export default function PrintableResume() {
  return (
    <section className="print-resume" aria-label="Printable Resume">
      <header className="pr-header">
        <div>
          <h1 className="pr-name">{FULL_NAME.toUpperCase()}</h1>
          <p className="pr-role">{ROLE}</p>
          <p className="pr-contact">
            {EMAIL} | {PHONE}
            <br />
            {LOCATION}
          </p>
        </div>
      </header>

      <div className="pr-section">
        <h2 className="pr-heading">SUMMARY</h2>
        {about.map((para) => (
          <p key={para} className="pr-para">
            {para}
          </p>
        ))}
      </div>

      <div className="pr-section">
        <h2 className="pr-heading">SKILLS</h2>
        <ul className="pr-list pr-skills-list">
          {resumeSkills.map((group) => (
            <li key={group.label}>
              <strong>{group.label}:</strong> {group.items.join(", ")}
            </li>
          ))}
        </ul>
      </div>

      <div className="pr-section">
        <h2 className="pr-heading">EXPERIENCE</h2>
        {experience.map((job) => (
          <div key={`${job.company}-${job.period}`} className="pr-block">
            <div className="pr-row">
              <strong>
                {job.role} | {job.company}
              </strong>
              <span className="pr-period">{job.period}</span>
            </div>
            <ul className="pr-list">
              {job.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            {job.company.startsWith("Optimumbrew") && (
              <div className="pr-subblock">
                <p className="pr-subheading">
                  Products &amp; Applications Worked On (14+ Apps · 20M+ User Reach)
                </p>
                <p className="pr-para">
                  {productsWorkedOn.map((prod) => prod.name).join(", ")}.
                </p>
                <p className="pr-para">{job.about}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="pr-section">
        <h2 className="pr-heading">EDUCATION</h2>
        {education.map((edu) => (
          <div key={edu.institution} className="pr-block">
            <div className="pr-row">
              <strong>{edu.institution}</strong>
              <span className="pr-period">{edu.year}</span>
            </div>
            <p className="pr-para">{edu.credential}</p>
            <ul className="pr-list">
              {edu.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="pr-section">
        <h2 className="pr-heading">PROJECTS</h2>
        {resumeProjects.map((proj) => (
          <div key={proj.title} className="pr-block">
            <p className="pr-subheading">{proj.title}</p>
            <p className="pr-para">{proj.description}</p>
            <ul className="pr-list">
              {proj.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
