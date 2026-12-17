import { Link } from "react-router-dom";
import { EMAIL } from "../components/Layout";

const UPDATED = "December 17, 2026";

const BUSINESS = {
  name: "Elle Hamson LLC",
  address: "5441 S Macadam Ave, Ste N, Portland, OR 97239",
};

export function Privacy() {
  return (
    <article className="legal-page">
      <div className="container legal-inner">
        <Link to="/" className="back-link">
          ← Home
        </Link>
        <h1>Privacy policy</h1>
        <p className="legal-updated">Last updated {UPDATED}</p>

        <p>
          This site, ellehamson.com, is run by {BUSINESS.name}, an Oregon
          limited liability company. This page explains what information the
          site collects and what happens to it. The short version: very
          little, and I don't sell or share it.
        </p>

        <h2>What I collect</h2>
        <p>
          <strong>The contact form.</strong> If you send a message, I receive
          the name, email address, topic and message you enter. I use it only
          to read and reply to your message, and to keep a record of our
          conversation.
        </p>
        <p>
          <strong>Basic server logs.</strong> The site is hosted on Cloudflare.
          Like any web host, Cloudflare processes technical information such as
          your IP address and browser type to deliver the site and protect it
          from abuse. See{" "}
          <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener noreferrer">
            Cloudflare's privacy policy
          </a>
          .
        </p>
        <p>
          <strong>Map tiles.</strong> The polling place demo loads map images
          from OpenStreetMap, which receives your IP address when the map
          loads. See the{" "}
          <a
            href="https://osmfoundation.org/wiki/Privacy_Policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            OpenStreetMap Foundation privacy policy
          </a>
          .
        </p>

        <h2>What I don't do</h2>
        <ul>
          <li>No analytics, advertising or tracking cookies.</li>
          <li>No selling, renting or sharing your information with anyone.</li>
          <li>No adding you to a mailing list.</li>
        </ul>

        <h2>Do Not Track</h2>
        <p>
          Because the site doesn't track visitors across sites or over time, it
          behaves the same whether or not your browser sends a Do Not Track
          signal.
        </p>

        <h2>How long I keep it</h2>
        <p>
          Messages sent through the form are stored in a database on Cloudflare
          and kept for as long as I need them to respond and keep business
          records. You can ask me to delete your message at any time.
        </p>

        <h2>Your choices</h2>
        <p>
          To see, correct or delete anything you've sent me, email{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. I'll respond within 30 days.
        </p>

        <h2>Children</h2>
        <p>
          This site isn't directed at children under 13, and I don't knowingly
          collect their information.
        </p>

        <h2>Changes</h2>
        <p>
          If this policy changes, I'll update it here and change the date at
          the top.
        </p>

        <h2>Contact</h2>
        <p>
          {BUSINESS.name}
          <br />
          {BUSINESS.address}
          <br />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
      </div>
    </article>
  );
}

export function Accessibility() {
  return (
    <article className="legal-page">
      <div className="container legal-inner">
        <Link to="/" className="back-link">
          ← Home
        </Link>
        <h1>Accessibility</h1>
        <p className="legal-updated">Last updated {UPDATED}</p>

        <p>
          Accessibility is a big part of my work, so I hold this site to the
          same standard I use for clients: the Web Content Accessibility
          Guidelines (WCAG) 2.1, level AA.
        </p>

        <h2>What that means here</h2>
        <ul>
          <li>Every page works with a keyboard alone, with a visible focus outline.</li>
          <li>Pages use proper headings and landmarks, and there's a skip link to the main content.</li>
          <li>Text meets AA color contrast.</li>
          <li>Form fields have labels, and form errors and confirmations are announced to screen readers.</li>
          <li>Animation turns off if your device is set to reduce motion.</li>
        </ul>

        <h2>Known limitations</h2>
        <ul>
          <li>
            The Scott Perry Skincare receipt is shown as a screenshot. It has a
            text description, but the full text of the original page isn't
            available here.
          </li>
          <li>
            The interactive demos recreate other organizations' products, so
            they keep those products' colors and fonts.
          </li>
          <li>Linked sites belong to their owners and may not meet the same standard.</li>
        </ul>

        <h2>Tell me if something doesn't work</h2>
        <p>
          If you run into a barrier on this site, email{" "}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with the page and what
          happened. I'll fix it or get you the information another way.
        </p>
      </div>
    </article>
  );
}
