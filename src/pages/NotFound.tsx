import { useEffect } from "react";
import { Link } from "react-router-dom";

export function NotFound() {
  useEffect(() => {
    document.title = "Page not found — Elle Hamson";
  }, []);

  return (
    <section className="hero">
      <p className="kicker">404</p>
      <h1>That page is not here.</h1>
      <p className="lede">
        <Link to="/">Back to the work</Link>
      </p>
    </section>
  );
}
