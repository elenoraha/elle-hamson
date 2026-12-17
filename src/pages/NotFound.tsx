import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <section className="intro">
      <div className="container">
        <h1>Page not found</h1>
        <p className="intro-text">
          That page doesn't exist, or it moved when I reorganized the site.
        </p>
        <div className="button-row">
          <Link to="/" className="button">
            Go to the home page
          </Link>
          <Link to="/#work" className="button button-secondary">
            See my work
          </Link>
        </div>
      </div>
    </section>
  );
}
