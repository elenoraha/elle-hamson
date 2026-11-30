import type { ReactNode } from "react";
import { Link } from "react-router-dom";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#practice", label: "Practice" },
  { href: "/#contact", label: "Contact" },
];

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="shell">
        <header className="rail">
          <div className="rail-id">
            <Link className="name" to="/">
              Elle Hamson
            </Link>
            <p className="pronouns">she/her · Portland</p>
            <p className="role">Senior full stack engineer</p>
          </div>
          <nav aria-label="Primary">
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="rail-contact">
            <a href="mailto:elenoraha@gmail.com">elenoraha@gmail.com</a>
            <a
              href="https://www.linkedin.com/in/elle-hamson-68838588"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </header>
        <main id="content" tabIndex={-1}>
          {children}
        </main>
      </div>
    </>
  );
}
