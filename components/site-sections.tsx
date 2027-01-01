import {
  about,
  contact,
  experience,
  profile,
  recognition,
  services,
  stack,
  work,
} from "@/lib/profile";

type SectionIntroProps = {
  eyebrow: string;
  title: string;
  lede?: string;
  titleId: string;
};

function SectionIntro({ eyebrow, title, lede, titleId }: SectionIntroProps) {
  return (
    <div className="section-head">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title" id={titleId}>
        {title}
      </h2>
      {lede ? <p className="section-lede">{lede}</p> : null}
    </div>
  );
}

function BulletList({
  items,
  className = "",
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <ul className={`bullet-list ${className}`.trim()}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function SiteSections() {
  return (
    <div className="site-body">
      {/* 01 — About */}
      <section id="about" className="site-section" aria-labelledby="about-title">
        <div className="site-container">
          <SectionIntro
            eyebrow={about.eyebrow}
            title={about.heading}
            titleId="about-title"
          />

          <div className="about-grid">
            <div className="about-copy">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <aside className="about-card glass-card" aria-label="Quick facts">
              <p className="micro-label">Based in</p>
              <p className="about-location">{profile.location}</p>
              <p className="about-availability">
                <span className="status-dot" aria-hidden="true" />
                {profile.availability}
              </p>

              <hr />

              <p className="micro-label">Focus</p>
              <p className="about-focus">{profile.role}</p>

              <hr />

              <dl className="about-contact">
                <div>
                  <dt className="micro-label">Email</dt>
                  <dd>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </dd>
                </div>
                <div>
                  <dt className="micro-label">Phone</dt>
                  <dd>
                    <a href={profile.phoneHref}>{profile.phone}</a>
                  </dd>
                </div>
              </dl>

              <div className="about-socials">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </aside>
          </div>

          <div className="stats-grid" role="list" aria-label="Selected outcomes">
            {about.stats.map((stat) => (
              <div className="stat" role="listitem" key={stat.value}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — Services */}
      <section
        id="services"
        className="site-section"
        aria-labelledby="services-title"
      >
        <div className="site-container">
          <SectionIntro
            eyebrow={services.eyebrow}
            title={services.heading}
            lede={services.lede}
            titleId="services-title"
          />

          <ol className="services-grid">
            {services.items.map((service) => (
              <li className="service-card glass-card" key={service.index}>
                <div className="service-meta">
                  <span>{service.index}</span>
                  <span className="service-dot" aria-hidden="true" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 03 — Selected work */}
      <section id="work" className="site-section" aria-labelledby="work-title">
        <div className="site-container">
          <SectionIntro
            eyebrow={work.eyebrow}
            title={work.heading}
            lede={work.lede}
            titleId="work-title"
          />

          <div className="projects-grid">
            {work.items.map((project) => (
              <article className="project-card glass-card" key={project.index}>
                <div className="service-meta">
                  <span>{project.index}</span>
                  <span className="project-tag">{project.tag}</span>
                </div>

                <h3>{project.title}</h3>

                <ul className="chip-list" aria-label="Tech stack">
                  {project.stack.map((tech) => (
                    <li className="chip" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <BulletList items={project.points} className="project-points" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — Experience & education */}
      <section
        id="experience"
        className="site-section"
        aria-labelledby="experience-title"
      >
        <div className="site-container">
          <SectionIntro
            eyebrow={experience.eyebrow}
            title={experience.heading}
            titleId="experience-title"
          />

          <div className="experience-grid">
            <div>
              <h3 className="column-label">Experience</h3>
              <ol className="timeline">
                {experience.roles.map((item) => (
                  <li className="timeline-item" key={item.role}>
                    <div className="timeline-head">
                      <h4>{item.role}</h4>
                      <span className="timeline-period">{item.period}</span>
                    </div>
                    <p className="timeline-org">{item.company}</p>
                    <BulletList items={item.points} />
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="column-label">Education</h3>
              <div className="education-list">
                {experience.education.map((item) => (
                  <article className="education-card glass-card" key={item.degree}>
                    <h4>{item.degree}</h4>
                    <p className="education-school">{item.school}</p>
                    <ul className="chip-list" aria-label="Period and result">
                      <li className="chip">{item.period}</li>
                      <li className="chip chip-accent">{item.score}</li>
                    </ul>
                    <p className="education-coursework">
                      <span className="micro-label">Relevant coursework</span>
                      {item.coursework}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — Technical stack */}
      <section id="stack" className="site-section" aria-labelledby="stack-title">
        <div className="site-container">
          <SectionIntro
            eyebrow={stack.eyebrow}
            title={stack.heading}
            titleId="stack-title"
          />

          <div className="stack-grid">
            {stack.groups.map((group) => (
              <article className="stack-card glass-card" key={group.label}>
                <h3 className="column-label">{group.label}</h3>
                <ul className="chip-list" aria-label={group.label}>
                  {group.items.map((item) => (
                    <li className="chip" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — Certifications & languages */}
      <section
        id="certifications"
        className="site-section"
        aria-labelledby="certifications-title"
      >
        <div className="site-container">
          <SectionIntro
            eyebrow={recognition.eyebrow}
            title={recognition.heading}
            titleId="certifications-title"
          />

          <div className="recognition-grid">
            <ul className="cert-list" aria-label="Certifications">
              {recognition.certifications.map((cert) => (
                <li className="cert-item" key={cert.title}>
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className="cert-title">{cert.title}</span>
                </li>
              ))}
            </ul>

            <aside className="languages-card glass-card" aria-label="Languages">
              <h3 className="column-label">Languages</h3>
              <dl className="language-list">
                {recognition.languages.map((language) => (
                  <div className="language-row" key={language.name}>
                    <dt>{language.name}</dt>
                    <dd>{language.level}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* 07 — Contact */}
      <section id="contact" className="site-section" aria-labelledby="contact-title">
        <div className="site-container">
          <div className="contact-panel glass-card">
            <div className="contact-main">
              <p className="eyebrow">{contact.eyebrow}</p>
              <h2 className="contact-title" id="contact-title">
                {contact.heading}
              </h2>
              <p className="contact-lede">{contact.lede}</p>

              <div className="contact-actions">
                <a
                  className="pill-button"
                  href={`mailto:${profile.email}?subject=Project%20enquiry`}
                >
                  {contact.emailCta}
                </a>
                <a className="pill-button pill-ghost" href={profile.phoneHref}>
                  {contact.phoneCta}
                </a>
                <a
                  className="pill-button pill-ghost"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="pill-button pill-ghost"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <dl className="contact-details">
              <div>
                <dt className="micro-label">Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </dd>
              </div>
              <div>
                <dt className="micro-label">Phone</dt>
                <dd>
                  <a href={profile.phoneHref}>{profile.phone}</a>
                </dd>
              </div>
              <div>
                <dt className="micro-label">Location</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt className="micro-label">Availability</dt>
                <dd>{profile.availability}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-container site-footer-inner">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>{profile.tagline.join(" · ")}</p>
          <p className="site-footer-links">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href="#top">Back to top ↑</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
