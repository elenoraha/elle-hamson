import { useMemo, useState } from "react";
import senateData from "../data/senate.json";
import statePathsData from "../data/statePaths.json";

type Senator = {
  name: string;
  year: string;
  img: string;
};

type StateEntry = {
  name: string;
  active: boolean;
  people: Senator[];
};

type StatePathEntry = {
  id: string;
  d: string[];
};

const senate = senateData as Record<string, StateEntry>;
const statePathMap = Object.fromEntries(
  (statePathsData as StatePathEntry[]).map((entry) => [
    entry.id.toUpperCase(),
    entry.d.join(" "),
  ]),
) as Record<string, string>;

function parseSenator(rawName: string): {
  cleanName: string;
  party: "D" | "R" | "I" | string;
  initials: string;
} {
  const match = rawName.match(/^(.*?)\s*\(([A-Z])\)\s*$/);
  const cleanName = match ? match[1].trim() : rawName.trim();
  const party = match ? match[2] : "";
  const parts = cleanName.split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : cleanName.slice(0, 2).toUpperCase();
  return { cleanName, party, initials };
}

function SenatorPortrait({ senator }: { senator: Senator }) {
  const [failed, setFailed] = useState(false);
  const { cleanName, party, initials } = parseSenator(senator.name);
  const isNonDem = party !== "D";

  return (
    <div
      className={`smp-portrait-wrap ${isNonDem ? "is-non-dem" : ""}`}
      aria-hidden="true"
    >
      {!failed && senator.img ? (
        <img
          src={senator.img}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="smp-portrait-fallback" title={cleanName}>
          {initials}
        </span>
      )}
    </div>
  );
}

export function SenateMap() {
  const [selected, setSelected] = useState<string>("OR");
  const [hovered, setHovered] = useState<string | null>(null);

  const sortedStates = useMemo(
    () =>
      Object.entries(senate)
        .filter(([code]) => Boolean(statePathMap[code]))
        .sort((a, b) => a[1].name.localeCompare(b[1].name)),
    [],
  );

  const current = senate[selected] ?? senate.OR;
  const hoverState = hovered ? senate[hovered] : null;

  return (
    <div className="smp-surface" role="region" aria-label="Interactive U.S. Senate delegation map">
      <div className="smp-top">
        <div className="smp-intro-col">
          <p className="smp-mission">
            Senate Majority PAC works coast to coast to protect and expand the
            Democratic majority in the U.S. Senate. Choose any state on the map
            or from the menu to inspect its current delegation and 2028 race
            status.
          </p>
          <div className="smp-select-wrap">
            <label htmlFor="smp-state-select" className="sr-only">
              Select a state
            </label>
            <select
              id="smp-state-select"
              className="smp-select"
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
            >
              {sortedStates.map(([code, state]) => (
                <option key={code} value={code}>
                  {state.name}
                  {state.active ? " — 2028 Race" : ""}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="smp-dot-divider" aria-hidden="true" />

        <div className="smp-state-header" aria-live="polite" aria-atomic="true">
          <h3 className="smp-state-title">{current.name}</h3>
          <p className="smp-race-status">
            {current.active
              ? "This state has a 2028 Senate race."
              : "Neither Senate seat in this state is on the 2028 ballot."}
          </p>
        </div>
      </div>

      <div className="smp-body">
        <div className="smp-map-col">
          <div className="smp-map-stage">
            {hoverState && (
              <div className="smp-hover-pill" aria-hidden="true">
                <strong>{hoverState.name}</strong>
                <span>{hoverState.active ? "2028 Senate Race" : "No 2028 Race"}</span>
              </div>
            )}
            <svg
              viewBox="0 0 741 522"
              className="smp-svg"
              role="group"
              aria-label="United States map — select a state to view its two U.S. Senators"
            >
              {sortedStates.map(([code, state]) => {
                const d = statePathMap[code];
                const isSelected = selected === code;
                const isHovered = hovered === code;
                return (
                  <path
                    key={code}
                    d={d}
                    role="button"
                    tabIndex={0}
                    aria-label={`${state.name}${state.active ? ", has 2028 Senate race" : ""}`}
                    aria-pressed={isSelected}
                    className={[
                      "smp-state-path",
                      state.active ? "has-race" : "no-race",
                      isSelected ? "is-selected" : "",
                      isHovered ? "is-hovered" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() => setSelected(code)}
                    onMouseEnter={() => setHovered(code)}
                    onMouseLeave={() => setHovered((prev) => (prev === code ? null : prev))}
                    onFocus={() => setHovered(code)}
                    onBlur={() => setHovered((prev) => (prev === code ? null : prev))}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelected(code);
                      }
                    }}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        <div className="smp-delegation-col">
          <ul className="smp-candidate-list" aria-label={`${current.name} Senators`}>
            {current.people.map((senator) => {
              const isNextCycle = senator.year === "2026";
              return (
                <li key={senator.name} className="smp-candidate-item">
                  <div className="smp-candidate-info">
                    <p className="smp-candidate-name">{senator.name}</p>
                    <p
                      className={`smp-election-pill ${isNextCycle ? "is-2026" : "is-2028"}`}
                    >
                      Election Year: {senator.year}
                    </p>
                  </div>
                  <SenatorPortrait senator={senator} />
                </li>
              );
            })}
          </ul>

          <div className="smp-legend-block">
            <div className="smp-legend-swatches">
              <span className="smp-swatch-row">
                <span className="smp-swatch is-race" aria-hidden="true" />
                States with 2028 Senate Race
              </span>
              <span className="smp-swatch-row is-muted">
                <span className="smp-swatch is-no-race" aria-hidden="true" />
                No 2028 Race
              </span>
            </div>
            <svg
              className="smp-key-ornament"
              viewBox="0 0 324 59"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="8" cy="8" r="6.5" stroke="#2487BE" strokeWidth="3" fill="#E2E9F0" />
              <path
                d="M14.5 8H258L304 54H324"
                stroke="#2487BE"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <p className="smp-key-caption">
              Click or tab to any state to see the current make-up of its Senate
              delegation. Non-Democratic incumbents render in grayscale, matching
              the live campaign build.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
