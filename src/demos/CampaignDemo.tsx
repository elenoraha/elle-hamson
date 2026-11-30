import { useState } from "react";

const sites = [
  {
    id: "schiff",
    name: "Adam Schiff",
    src: "/work/schiff-home.jpg",
    alt: "Adam Schiff for Senate homepage, with a signup form beside a portrait.",
    href: "https://www.adamschiff.com/",
  },
  {
    id: "ilhan",
    name: "Ilhan Omar",
    src: "/work/ilhan-home.jpg",
    alt: "Ilhan Omar campaign homepage, with a headline, photograph, and signup form.",
    href: "https://ilhanomar.com/",
  },
  {
    id: "jeffries",
    name: "Hakeem Jeffries",
    src: "/work/jeffries-home.jpg",
    alt: "Hakeem Jeffries campaign homepage, with a signup panel and donation bar.",
    href: "https://hakeemjeffries.com/",
  },
];

const amounts = [5, 15, 25, 50];

export function CampaignDemo() {
  const [site, setSite] = useState(sites[0]);
  const [amount, setAmount] = useState(25);

  return (
    <div className="camp">
      <div className="camp-bar">
        <div className="camp-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div role="tablist" aria-label="Campaign sites">
          {sites.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={site.id === item.id}
              onClick={() => setSite(item)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
      <img src={site.src} alt={site.alt} />
      <div className="camp-chip">
        <p id="chip-label">Chip in</p>
        <div role="radiogroup" aria-labelledby="chip-label">
          {amounts.map((value) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={amount === value}
              onClick={() => setAmount(value)}
            >
              ${value}
            </button>
          ))}
        </div>
        <p className="camp-total" aria-live="polite">
          ${amount} selected
        </p>
        <a href={site.href} target="_blank" rel="noreferrer">
          Open {site.name}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
