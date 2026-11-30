import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ContactForm } from "../components/ContactForm";
import { DemoStage } from "../demos/DemoStage";
import { projects } from "../content";

const preview: Record<string, string> = {
  "voter-formation-project": "Registration",
  wordchain: "Word chain",
  "skin-perry": "Product page",
  authentic: "Campaigns",
  "community-tech-alliance": "Data",
  onpoint: "Tools",
};

export function Home() {
  useEffect(() => {
    document.title = "Elle Hamson";
  }, []);

  return (
    <>
      <section className="intro" aria-labelledby="intro-title">
        <h1 id="intro-title">Interfaces you can use.</h1>
        <p>Registration, a word game, campaign sites, and a product page. Click them.</p>
      </section>
      <DemoStage />
      <section id="work" className="work" aria-labelledby="work-title">
        <h2 id="work-title">Work</h2>
        <ul>
          {projects.map((project) => (
            <li key={project.slug}>
              <Link to={`/work/${project.slug}`}>
                <span className="card-kind">{preview[project.slug]}</span>
                <span className="card-title">{project.title}</span>
                <span className="card-role">
                  {project.role}
                  <span>{project.year}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="contact" className="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <p>
          <a href="mailto:elenoraha@gmail.com">elenoraha@gmail.com</a>
        </p>
        <ContactForm />
      </section>
    </>
  );
}
