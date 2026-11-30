import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header className="top">
        <Link className="name" to="/">
          Elle Hamson
        </Link>
        <p className="top-role">she/her · Portland · Senior full stack engineer</p>
        <nav aria-label="Primary">
          <a href="/#work">Work</a>
          <a href="/#contact">Contact</a>
          <a href="mailto:elenoraha@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/elle-hamson-68838588" target="_blank" rel="noreferrer">
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      </header>
      <main id="content" tabIndex={-1}>
        {children}
      </main>
    </>
  );
}
