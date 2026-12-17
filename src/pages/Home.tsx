import { type CSSProperties, useState } from "react";
import { Link } from "react-router-dom";
import { ContactForm } from "../components/ContactForm";
import { EMAIL, GITHUB, LINKEDIN } from "../components/Layout";
import { CountUp, PointerArea } from "../components/Motion";
import { PROJECTS, ROLES, SKILLS } from "../data/projects";

const ORGS = [
  "Ilhan Omar for Congress",
  "Adam Schiff for Senate",
  "Senate Majority PAC",
  "Voter Formation Project",
  "Community Tech Alliance",
  "OnPoint Community Credit Union",
  "UW WordChain",
];

// Card widths on the 12-column work grid, in order.
const SPANS = [7, 5, 5, 7, 12];

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1 className="hero-name rise">
              Elle Hamson
            </h1>
            <p className="hero-lead rise">
              Senior full-stack engineer in Portland. I wireframe, design and
              build web apps, and the data systems behind them, mostly for
              campaigns and civic groups.
            </p>
            <div className="button-row rise">
              <a href="#work" className="button">
                See my work
              </a>
              <a href="#contact" className="button button-ghost">
                Get in touch
              </a>
            </div>
            <p className="hero-small rise">
              el-EE ham-son · she/her · Remote or Portland, OR
            </p>
          </div>

          <div className="hero-visual rise" aria-hidden="true">
          <PointerArea className="hero-stack">
            <div className="stack-card stack-back">
              <img src="/work/schiff-desktop.jpg" alt="" />
            </div>
            <div className="stack-card stack-mid">
              <img src="/grabs/vfp-finder.png" alt="" />
            </div>
            <div className="stack-card stack-front">
              <img src="/grabs/wordchain-play.png" alt="" />
            </div>
          </PointerArea>
          </div>
        </div>

        <div className="container">
          <dl className="stats" data-reveal>
            <div>
              <dt>Years building for the web</dt>
              <dd>
                <CountUp value={10} suffix="+" />
              </dd>
            </div>
            <div>
              <dt>Uptime through election traffic</dt>
              <dd>
                <CountUp value={99.9} decimals={1} suffix="%" />
              </dd>
            </div>
            <div>
              <dt>More registration click-throughs</dt>
              <dd>
                <CountUp value={130} prefix="+" suffix="%" />
              </dd>
            </div>
            <div>
              <dt>Campaign sites shipped</dt>
              <dd>
                <CountUp value={30} suffix="+" />
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="marquee" aria-label="Organizations I've built for">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>
              {ORGS.map((org) => (
                <li key={org}>{org}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section id="work" className="section" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-head" data-reveal>
            <h2 id="work-heading" className="display-heading">
              Selected work
            </h2>
            <p>
              Five projects, three with working demos you can try right on the
              page.
            </p>
          </div>

          <ul className="work-grid">
            {PROJECTS.map((project, i) => (
              <PointerArea
                as="li"
                key={project.slug}
                className={`work-card ${SPANS[i] === 12 ? "is-wide" : ""}`}
                style={
                  {
                    "--span": SPANS[i] ?? 6,
                    "--tint": project.color.tint,
                    "--ink": project.color.ink,
                  } as CSSProperties
                }
              >
                <div className="work-card-inner" data-reveal>
                  <div className="work-media">
                    {project.card.image && (
                      <img
                        src={project.card.image}
                        alt=""
                        loading={i < 2 ? "eager" : "lazy"}
                        style={{ objectPosition: project.card.position ?? "center" }}
                      />
                    )}
                    <span className="cursor-label" aria-hidden="true">
                      View project
                    </span>
                  </div>
                  <div className="work-info">
                    <div>
                      <h3>
                        <Link to={`/work/${project.slug}`}>{project.title}</Link>
                      </h3>
                      <p className="work-summary">{project.summary}</p>
                    </div>
                    <div className="work-side">
                      <p className="work-meta">{project.meta}</p>
                      <ul className="tag-list">
                        {project.tags.map((t) => (
                          <li key={t} className={t === "Live demo" ? "is-live" : ""}>
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </PointerArea>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="experience"
        className="section section-alt"
        aria-labelledby="experience-heading"
      >
        <div className="container experience-grid">
          <div className="experience-intro" data-reveal>
            <h2 id="experience-heading" className="display-heading">
              Experience
            </h2>
            <p>
              I've been building for the web for over ten years and leading
              engineering teams for the last several. I care about how a team
              works together as much as what it ships.
            </p>
            <a href={LINKEDIN} className="arrow-link" target="_blank" rel="noopener noreferrer">
              Full history on LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div>
            <ol className="role-list">
              {ROLES.map((r) => (
                <li key={r.org} className="role" data-reveal>
                  <p className="role-period">{r.period}</p>
                  <div>
                    <h3>{r.org}</h3>
                    <p className="role-title">{r.role}</p>
                    <p>{r.text}</p>
                    {r.slug && (
                      <Link to={`/work/${r.slug}`} className="arrow-link">
                        See the work <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <div className="two-col" data-reveal>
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
        </div>
      </section>

      <section id="contract" className="contract" aria-labelledby="contract-heading">
        <div className="container contract-grid">
          <div data-reveal>
            <p className="contract-kicker">Elle Hamson LLC</p>
            <h2 id="contract-heading" className="display-heading">
              Need something built?
            </h2>
            <p>
              I take on a small number of contract projects through my
              company. <Link to="/work/wordchain">WordChain</Link> is a recent
              one, from wireframes to launch.
            </p>
            <Link to="/?topic=contract#contact" className="button button-light">
              Tell me about your project
            </Link>
          </div>
          <ul className="offer-list">
            {[
              ["Accessibility", "Reviews and fixes for sites that need to meet WCAG."],
              ["Campaign and nonprofit sites", "Fast, accessible, ready for a traffic spike."],
              ["Small web apps", "From wireframes and requirements to a working launch."],
              ["Data pipelines", "Getting data where it needs to go, and reporting on it."],
            ].map(([title, text], i) => (
              <li key={title} data-reveal>
                <span className="offer-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="section" aria-labelledby="contact-heading">
        <div className="container">
          <h2 id="contact-heading" className="contact-heading" data-reveal>
            Let's talk.
          </h2>
          <div className="contact-grid">
            <div data-reveal>
              <p className="contact-lead">
                Hiring for a senior or lead role, or have a project in mind?
                Email is the quickest way to reach me.
              </p>
              <EmailCopy />
              <ul className="plain-links">
                <li>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a href={GITHUB} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                </li>
              </ul>
            </div>
            <div data-reveal>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function EmailCopy() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <div className="email-copy">
      <a href={`mailto:${EMAIL}`} className="email-big">
        {EMAIL}
      </a>
      <button type="button" className="copy-button" onClick={copy}>
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
