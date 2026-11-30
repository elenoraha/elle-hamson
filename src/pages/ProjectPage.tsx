import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { neighbors, projectBySlug } from "../content";
import { DemoStage, type DemoId } from "../demos/DemoStage";
import { NotFound } from "./NotFound";

const demoFor: Record<string, DemoId | null> = {
  "voter-formation-project": "register",
  wordchain: "chain",
  "skin-perry": "routine",
  authentic: "sites",
  "community-tech-alliance": null,
  onpoint: null,
};

export function ProjectPage() {
  const { slug = "" } = useParams();
  const project = projectBySlug(slug);

  useEffect(() => {
    if (project) document.title = `${project.title} — Elle Hamson`;
  }, [project]);

  if (!project) return <NotFound />;

  const demo = demoFor[project.slug];
  const { previous, next } = neighbors(project.slug);

  return (
    <article className="case">
      <p className="back">
        <Link to="/#work">All work</Link>
      </p>
      <header className="case-head">
        <h1>{project.title}</h1>
        <p>
          {project.role} · {project.year}
        </p>
      </header>
      {demo ? <DemoStage initial={demo} /> : null}
      {project.liveUrl ? (
        <p className="live-link">
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            {project.liveLabel ?? "Open the live site"}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      ) : null}
      <details className="notes">
        <summary>Notes on the work</summary>
        <p>{project.problem}</p>
        <ul>
          {project.contribution.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <ul className="outcomes">
          {project.outcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </details>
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
