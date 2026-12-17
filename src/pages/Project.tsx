import { type CSSProperties, useRef, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { PollingFinder } from "../components/PollingFinder";
import { SenateMap } from "../components/SenateMap";
import {
  PHONE_STAGE_META,
  type PhoneStage,
  WordChainPhone,
} from "../components/WordChainPhone";
import { getProject, PROJECTS, type Project as ProjectData } from "../data/projects";

export function Project() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <Navigate to="/404" replace />;

  const index = PROJECTS.indexOf(project);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <article
      className="project-page"
      key={project.slug}
      style={{ "--tint": project.color.tint, "--ink": project.color.ink } as CSSProperties}
    >
      <header className="project-hero">
        <div className="container">
          <Link to="/#work" className="back-link">
            ← All work
          </Link>
          <h1 data-reveal>{project.title}</h1>
          <div className="project-hero-meta" data-reveal>
            <p className="project-meta">{project.meta}</p>
            <ul className="tag-list">
              {project.tags.map((t) => (
                <li key={t} className={t === "Live demo" ? "is-live" : ""}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          {project.card.image && (
            <div className="project-hero-image" data-reveal>
              <img
                src={project.card.image}
                alt={project.card.imageAlt}
                style={{ objectPosition: project.card.position ?? "top" }}
              />
            </div>
          )}
        </div>
      </header>

      <div className="container project-body">
        <div className="project-text">
          {project.intro.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}

          <h2>{project.pointsHeading}</h2>
          <ul className="point-list">
            {project.points.map((point) => (
              <li key={point.slice(0, 24)}>{point}</li>
            ))}
          </ul>
        </div>

        <aside className="fact-box" aria-label="Project details">
          <dl>
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  {fact.href ? (
                    <a href={fact.href} target="_blank" rel="noopener noreferrer">
                      {fact.value} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {project.demo && (
        <section className="demo-section" aria-labelledby="demo-heading">
          <div className="container">
            <h2 id="demo-heading">{project.demo.heading}</h2>
            <p className="demo-note">{project.demo.note}</p>
            <Demo project={project} />
          </div>
        </section>
      )}

      {project.sites && (
        <section className="sites-section" aria-label="Sites">
          <div className="container">
            {project.sites.map((site) => (
              <div key={site.id} className="site-row">
                <div className="site-image">
                  <img src={site.image} alt={site.imageAlt} loading="lazy" />
                </div>
                <div>
                  <h2>{site.name}</h2>
                  <p className="project-meta">{site.context}</p>
                  <ul className="point-list">
                    {site.points.map((point) => (
                      <li key={point.slice(0, 24)}>{point}</li>
                    ))}
                  </ul>
                  <a
                    href={site.href}
                    className="text-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit {site.hrefLabel} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <nav
        className="next-project"
        aria-label="Next project"
        style={{ "--tint": next.color.tint, "--ink": next.color.ink } as CSSProperties}
      >
        <Link to={`/work/${next.slug}`} className="container next-inner">
          <span>
            <span className="next-label">Next project</span>
            <span className="next-title">{next.title}</span>
            <span className="next-summary">{next.summary}</span>
          </span>
          {next.card.image && (
            <span className="next-image">
              <img src={next.card.image} alt="" loading="lazy" />
            </span>
          )}
        </Link>
      </nav>
    </article>
  );
}

function Demo({ project }: { project: ProjectData }) {
  switch (project.slug) {
    case "voter-formation-project":
      return <PollingFinder />;
    case "senate-map":
      return (
        <div className="demo-frame">
          <SenateMap />
        </div>
      );
    case "wordchain":
      return <WordChainDemo />;
    case "scott-perry-skincare":
      return <ReceiptViewer />;
    default:
      return null;
  }
}

function WordChainDemo() {
  const [stage, setStage] = useState<PhoneStage>(0);
  const [tick, setTick] = useState(0);

  return (
    <div className="wc-demo">
      <ol className="step-list">
        {PHONE_STAGE_META.map((step, i) => (
          <li key={step.stage}>
            <button
              type="button"
              className={`step ${stage === step.stage ? "is-current" : ""}`}
              aria-pressed={stage === step.stage}
              onClick={() => {
                setStage(step.stage);
                setTick((t) => t + 1);
              }}
            >
              <span className="step-num">{i + 1}</span>
              <span>
                <strong>{step.title}</strong>
                <span className="step-detail">{step.detail}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="wc-demo-phone">
        <WordChainPhone
          activeStage={stage}
          manualSelectTick={tick}
          onStageChange={setStage}
        />
      </div>
    </div>
  );
}

const RECEIPT_SECTIONS = [
  { label: "Top", pct: 0 },
  { label: "The cart", pct: 0.16 },
  { label: "Perry vs. Stelson", pct: 0.44 },
  { label: "The plan", pct: 0.67 },
  { label: "Sources", pct: 0.94 },
];

function ReceiptViewer() {
  const ref = useRef<HTMLDivElement | null>(null);

  function jump(pct: number) {
    const el = ref.current;
    if (!el) return;
    el.scrollTo({ top: (el.scrollHeight - el.clientHeight) * pct, behavior: "smooth" });
  }

  return (
    <div className="receipt">
      <div className="receipt-bar" role="group" aria-label="Jump to a section of the receipt">
        {RECEIPT_SECTIONS.map((s) => (
          <button key={s.label} type="button" onClick={() => jump(s.pct)}>
            {s.label}
          </button>
        ))}
      </div>
      <div
        ref={ref}
        className="receipt-scroll"
        tabIndex={0}
        role="region"
        aria-label="Full page of the Scott Perry Skincare tariff receipt"
      >
        <img
          src="/grabs/skin-receipt-full.png"
          alt="The tariff receipt page: itemized skincare price increases, a Yale Budget Lab household cost estimate, a comparison of Scott Perry's and Janelle Stelson's records, an affordability plan, and sources"
        />
      </div>
    </div>
  );
}
