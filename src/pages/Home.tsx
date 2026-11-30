import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import { ContactForm } from "../components/ContactForm";
import { filters, projects, type Group } from "../content";

export function Home() {
  const [group, setGroup] = useState<Group>("all");
  const [order, setOrder] = useState<string[] | null>(null);
  const filterLabel = useId();

  useEffect(() => {
    document.title = "Elle Hamson";
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/projects", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { projects?: { slug: string }[] } | null) => {
        if (!data?.projects) return;
        setOrder(data.projects.map((project) => project.slug));
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  const ordered = order
    ? [...projects].sort((a, b) => {
        const ai = order.indexOf(a.slug);
        const bi = order.indexOf(b.slug);
        if (ai === -1 && bi === -1) return 0;
        if (ai === -1) return 1;
        if (bi === -1) return -1;
        return ai - bi;
      })
    : projects;

  const visible = ordered.filter(
    (project) => group === "all" || project.group === group,
  );

  function move(key: string) {
    const index = filters.findIndex((filter) => filter.id === group);
    const next =
      key === "ArrowRight" || key === "ArrowDown"
        ? filters[(index + 1) % filters.length].id
        : filters[(index - 1 + filters.length) % filters.length].id;
    setGroup(next);
    requestAnimationFrame(() => {
      document.querySelector<HTMLButtonElement>(`[data-filter="${next}"]`)?.focus();
    });
  }

  return (
    <>
      <section className="hero">
        <p className="kicker">Interfaces, platforms, data</p>
        <h1>I design the screen, then I build the system behind it.</h1>
        <p className="lede">
          Civic technology, campaign sites, and product interfaces. React on
          the front. APIs, warehouses, and the release path behind that.
        </p>
      </section>

      <section id="work" className="section" aria-labelledby="work-title">
        <div className="section-head">
          <h2 id="work-title">Selected work</h2>
          <p id={filterLabel}>Six projects. Filter by the kind of work.</p>
        </div>
        <div
          className="filters"
          role="radiogroup"
          aria-labelledby={filterLabel}
          onKeyDown={(event) => {
            if (
              event.key === "ArrowRight" ||
              event.key === "ArrowDown" ||
              event.key === "ArrowLeft" ||
              event.key === "ArrowUp"
            ) {
              event.preventDefault();
              move(event.key);
            }
          }}
        >
          {filters.map((filter) => {
            const selected = group === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="radio"
                data-filter={filter.id}
                aria-checked={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setGroup(filter.id)}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
        <p className="count" aria-live="polite">
          Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>
        <ol className="work-list">
          {visible.map((project, index) => (
            <li key={project.slug}>
              <Link className="work-row" to={`/work/${project.slug}`}>
                <span className="index">{String(index + 1).padStart(2, "0")}</span>
                <span className="work-copy">
                  <span className="work-title">{project.title}</span>
                  <span className="work-summary">{project.summary}</span>
                </span>
                <span className="work-meta">
                  <span>{project.role}</span>
                  <span>{project.year}</span>
                  <span className="tag">
                    {project.source === "private" ? "Private source" : "Public site"}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section id="practice" className="section" aria-labelledby="practice-title">
        <h2 id="practice-title">Practice</h2>
        <div className="practice">
          <p>
            I start in the interface. Wireframes first, then a React UI someone
            can finish on a phone, with a keyboard, and in more than one
            language when the product needs it.
          </p>
          <p>
            The service behind that UI is part of the same job. Django REST or
            a JavaScript API, schema validation, and access control that is
            explicit. Data work sits next to the product: warehouse jobs,
            analytics, and a database this site writes to.
          </p>
          <p>
            Accessibility is a review item. Contrast, names, focus, and
            reduced motion are part of the build.
          </p>
          <p>
            This site is the small version of that practice. The page is React
            and TypeScript on Cloudflare Pages. A Worker stores contact
            messages in D1, a SQLite database. Source that should stay private
            is not in this repository. A live demo is a separate deployment,
            attached with an environment variable.
          </p>
        </div>
        <dl className="stack">
          <div>
            <dt>Interface</dt>
            <dd>React, TypeScript, Sass, Vue, Figma, WCAG</dd>
          </div>
          <div>
            <dt>Services</dt>
            <dd>Node, Django REST, Python, Cloudflare Workers</dd>
          </div>
          <div>
            <dt>Data</dt>
            <dd>SQL, D1, BigQuery, dbt, Firebase, Airflow</dd>
          </div>
          <div>
            <dt>Delivery</dt>
            <dd>GitHub Actions, GKE, Cloudflare, monitoring</dd>
          </div>
        </dl>
      </section>

      <section id="contact" className="section" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <p className="lede narrow">
          Email{" "}
          <a href="mailto:elenoraha@gmail.com">elenoraha@gmail.com</a> or send
          a note. Messages are stored so I can reply.
        </p>
        <ContactForm />
      </section>
    </>
  );
}
