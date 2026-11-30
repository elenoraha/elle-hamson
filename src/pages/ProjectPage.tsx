import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { LiveDemo } from "../components/LiveDemo";
import { neighbors, projectBySlug } from "../content";
import { NotFound } from "./NotFound";

export function ProjectPage() {
  const { slug = "" } = useParams();
  const project = projectBySlug(slug);

  useEffect(() => {
    if (project) document.title = `${project.title} — Elle Hamson`;
  }, [project]);

  if (!project) return <NotFound />;

  const { previous, next } = neighbors(project.slug);

  return (
    <article className="case">
      <p className="back">
        <Link to="/#work">All work</Link>
      </p>
      <header className="case-head">
        <p className="kicker">
          {project.year} · {project.role}
        </p>
        <h1>{project.title}</h1>
        <p className="lede">{project.summary}</p>
        <p className="tag">
          {project.source === "private" ? "Private source" : "Public site"}
        </p>
      </header>

      <section aria-labelledby="problem-title">
        <h2 id="problem-title">The problem</h2>
        <p>{project.problem}</p>
      </section>

      <section aria-labelledby="did-title">
        <h2 id="did-title">What I did</h2>
        <ul>
          {project.contribution.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="outcome-title">
        <h2 id="outcome-title">What changed</h2>
        <ul>
          {project.outcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="stack-title">
        <h2 id="stack-title">Stack</h2>
        <ul className="chips">
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {project.shots ? (
        <section aria-labelledby="shots-title">
          <h2 id="shots-title">Interfaces</h2>
          <div className="gallery">
            {project.shots.map((shot) => (
              <figure key={shot.src}>
                <img src={shot.src} alt={shot.alt} />
                <figcaption>
                  {shot.caption}{" "}
                  <a href={shot.href} target="_blank" rel="noreferrer">
                    Visit the site
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      {project.liveUrl ? (
        <p className="live-link">
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            {project.liveLabel ?? "Open the live site"}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      ) : null}

      {project.source === "private" ? (
        <section aria-labelledby="demo-title">
          <h2 id="demo-title">Live interface</h2>
          <LiveDemo
            url={project.demoUrl}
            title={`${project.title} live interface`}
            note={project.interfaceNote}
          />
        </section>
      ) : (
        <p className="interface-note">{project.interfaceNote}</p>
      )}

      <nav className="pager" aria-label="More work">
        {previous ? (
          <Link to={`/work/${previous.slug}`}>
            <span>Previous</span>
            {previous.title}
          </Link>
        ) : null}
        {next ? (
          <Link to={`/work/${next.slug}`}>
            <span>Next</span>
            {next.title}
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
