import { Link } from "react-router-dom";
import { ContactForm } from "../components/ContactForm";
import { EMAIL, GITHUB, LINKEDIN } from "../components/Layout";
import { PROJECTS, ROLES, SKILLS } from "../data/projects";

export function Home() {
  return (
    <>
      <section className="intro">
        <div className="container">
          <h1>Elle Hamson</h1>
          <p className="intro-title">
            Senior full-stack engineer in Portland, Oregon
            <span className="intro-aside">
              <span className="sep-desktop"> · </span>el-EE ham-son · she/her
            </span>
          </p>
          <p className="intro-text">
            I've been building for the web for over ten years, mostly for
            campaigns and civic organizations: voter tools that had to stay up
            on election day, websites for Senate and House races, and the data
            pipelines behind them. I've led engineering teams for the last
            several years, and I care about how a team works together as much
            as what it ships.
          </p>
          <p className="intro-status">
            <span className="status-dot" aria-hidden="true" />
            Open to full-time senior, staff and engineering lead roles. Remote
            or in Portland.
          </p>
          <div className="button-row">
            <a href="#work" className="button">
              See my work
            </a>
            <a href={`mailto:${EMAIL}`} className="button button-secondary">
              Email me
            </a>
            <a
              href={LINKEDIN}
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section id="work" className="section" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-head">
            <h2 id="work-heading">Selected work</h2>
            <p>Three of these have working demos you can try on the page.</p>
          </div>

          <ul className="project-grid">
            {PROJECTS.map((project, i) => (
              <li
                key={project.slug}
                className={`project-card ${i === 0 ? "is-featured" : ""}`}
              >
                <div className="project-card-image">
                  {project.card.image && (
                    <img
                      src={project.card.image}
                      alt=""
                      loading={i < 2 ? "eager" : "lazy"}
                      style={{ objectPosition: project.card.position ?? "center" }}
                    />
                  )}
                </div>
                <div className="project-card-body">
                  <h3>
                    <Link to={`/work/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p className="project-card-meta">{project.meta}</p>
                  <p>{project.summary}</p>
                  <span className="project-card-more" aria-hidden="true">
                    {project.demo ? "Read more and try the demo" : "Read more"} →
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="experience"
        className="section section-alt"
        aria-labelledby="experience-heading"
      >
        <div className="container">
          <div className="section-head">
            <h2 id="experience-heading">Experience</h2>
            <p>
              The short version. There's more on LinkedIn, and I'm happy to
              send a résumé.
            </p>
          </div>

          <ol className="role-list">
            {ROLES.map((r) => (
              <li key={r.org} className="role">
                <p className="role-period">{r.period}</p>
                <div>
                  <h3>
                    {r.role}, <span className="role-org">{r.org}</span>
                  </h3>
                  <p>{r.text}</p>
                  {r.slug && (
                    <Link to={`/work/${r.slug}`} className="text-link">
                      See the work
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <div className="two-col">
            <div>
              <h3 className="small-heading">Education</h3>
              <p>
                B.A., Elliott School of International Affairs, George
                Washington University
              </p>
              <p>
                Post-baccalaureate courses in computer science, Python and
                mathematics, Portland State University
              </p>
            </div>
            <div>
              <h3 className="small-heading">Tools I use most</h3>
              <dl className="skill-list">
                {SKILLS.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="contract" className="section" aria-labelledby="contract-heading">
        <div className="container">
          <div className="contract-box">
            <div>
              <h2 id="contract-heading">Contract work</h2>
              <p>
                I take on a small number of freelance projects through my
                company, Elle Hamson LLC.{" "}
                <Link to="/work/wordchain">WordChain</Link> is a recent one.
                I'm a good fit for:
              </p>
            </div>
            <ul className="check-list">
              <li>Accessibility reviews and fixes for existing sites</li>
              <li>Websites for campaigns, nonprofits and advocacy groups</li>
              <li>Small web apps, from wireframes to launch</li>
              <li>Data pipelines and reporting</li>
            </ul>
            <p className="contract-cta">
              <Link to="/?topic=contract#contact" className="button">
                Tell me about your project
              </Link>
              <span>Include what you need and when you need it by.</span>
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="section section-alt"
        aria-labelledby="contact-heading"
      >
        <div className="container contact-grid">
          <div>
            <h2 id="contact-heading">Get in touch</h2>
            <p>
              Email is the quickest way to reach me:{" "}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. You can also use this
              form.
            </p>
            <ul className="plain-links">
              <li>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
