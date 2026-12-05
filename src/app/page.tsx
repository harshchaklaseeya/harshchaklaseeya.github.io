import Image from "next/image";
import type { ReactNode } from "react";

import BrandMark from "@/components/BrandMark";
import ContactSection from "@/components/ContactSection";
import GardenFooter from "@/components/GardenFooter";
import PrintResumeButton from "@/components/PrintResumeButton";
import PrintableResume from "@/components/PrintableResume";
import SeasonalAtmosphere from "@/components/SeasonalAtmosphere";
import ThemeToggle from "@/components/ThemeToggle";
import {
  EMAIL,
  FULL_NAME,
  INITIALS,
  LOCATION,
  PHONE,
  ROLE,
  about,
  experience,
  highlights,
  productsWorkedOn,
  resumeProjects,
  stack,
  stats,
} from "@/data/portfolio";

function Section({
  id,
  title,
  aside,
  children,
}: {
  id: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <header className="section-head">
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
        {aside}
      </header>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SeasonalAtmosphere />
      <header className="topbar">
        <div className="topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <BrandMark />
            </span>
            <span className="brand-name">{FULL_NAME}</span>
          </a>
          <nav aria-label="Sections" className="topnav">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#products">Products</a>
            <a href="#work">Projects</a>
            <a href="#stack">Stack</a>
          </nav>
          <div className="topbar-end">
            <ThemeToggle />
            <a href="#contact" className="button button--primary">
              Contact
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <h1 className="hero-title">
              Crafting Android products for 20M+ users, engineered with AI-native speed.
            </h1>
            <p className="kicker">{ROLE}</p>
            <p className="hero-status">
              <span className="dot" aria-hidden="true" />
              5+ years in production Android · Open to Senior Mobile &amp; AI roles · {LOCATION}
            </p>
            <div className="hero-actions">
              <PrintResumeButton className="button button--primary" label="View resume" />
              <a className="button" href={`mailto:${EMAIL}`}>
                Email me
              </a>
            </div>
            <ul className="hero-links">
              <li>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </li>
              <li>
                <a href={`tel:${PHONE.replace(/\s+/g, "")}`}>{PHONE}</a>
              </li>
            </ul>
          </div>
          <div className="hero-visual">
            <div className="hero-portrait">
              <Image
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/about.webp`}
                alt={FULL_NAME}
                width={360}
                height={450}
                priority
                sizes="(min-width: 900px) 400px, 96px"
              />
            </div>
          </div>
        </section>

        <ul className="stats stats--band" aria-label="Highlights">
          {stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>

        <Section id="about" title="About">
          <div className="about-text">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="jobs">
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`} className="job">
                <p className="job-when">{job.period}</p>
                <div>
                  <h3 className="job-title">
                    <span>{job.company}</span>
                    <span className="job-role"> · {job.role}</span>
                  </h3>
                  <p className="job-about">{job.about}</p>
                  <ul className="job-points">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="products" title="Products & apps worked on">
          <div className="project-grid">
            {productsWorkedOn.map((product) => (
              <article className="project project--card" key={product.name}>
                <div className="project-text">
                  <h3 className="project-title">
                    <a
                      href={product.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {product.name}
                    </a>
                  </h3>
                  <p>{product.summary}</p>
                  <ul className="chips chips--small">
                    {product.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="project-links">
                    <a
                      href={product.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Google Play ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="work" title="Projects">
          <div className="project-grid">
            {resumeProjects.map((project) => (
              <article className="project project--card" key={project.title}>
                <div className="project-text">
                  <h3 className="project-title">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.title}
                    </a>
                  </h3>
                  <p>{project.description}</p>
                  <ul className="job-points">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <ul className="chips chips--small">
                    {project.techStack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <div className="project-links">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Page ↗
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="stack" title="Skills and education">
          <div className="split">
            <dl className="rows">
              {stack.map((group) => (
                <div key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
            <dl className="rows rows--stacked">
              {highlights.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <ContactSection />
        <PrintableResume />
      </main>

      <GardenFooter />
    </>
  );
}
