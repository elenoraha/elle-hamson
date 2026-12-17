import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

type LocationType = "early" | "election" | "dropoff";

type VotingSite = {
  id: string;
  name: string;
  addressLine: string;
  cityStateZip: string;
  type: LocationType;
  lat: number;
  lng: number;
  distanceMiles: string;
  hours: string[];
};

type VoterFixture = {
  id: string;
  label: string;
  voterAddress: string;
  homeLat: number;
  homeLng: number;
  defaultZoom: number;
  sites: VotingSite[];
};

const FIXTURES: VoterFixture[] = [
  {
    id: "portland",
    label: "Portland, OR (97202)",
    voterAddress: "1420 SE Division St, Portland, OR 97202",
    homeLat: 45.5048,
    homeLng: -122.6512,
    defaultZoom: 13,
    sites: [
      {
        id: "pdx-1",
        name: "Multnomah County Duniway-Lovejoy Elections Center",
        addressLine: "1040 SE Morrison St",
        cityStateZip: "Portland, OR 97214",
        type: "early",
        lat: 45.5173,
        lng: -122.6551,
        distanceMiles: "0.9 mi",
        hours: [
          "Mon - Fri: 8:00 AM - 5:00 PM",
          "Sat, Nov 2: 10:00 AM - 2:00 PM",
          "Mon, Nov 4: 8:00 AM - 7:00 PM",
          "Tue, Nov 5: 7:00 AM - 8:00 PM",
        ],
      },
      {
        id: "pdx-2",
        name: "Holgate Library Official Ballot Drop Site",
        addressLine: "7905 SE Holgate Blvd",
        cityStateZip: "Portland, OR 97206",
        type: "dropoff",
        lat: 45.4906,
        lng: -122.5818,
        distanceMiles: "1.8 mi",
        hours: ["Open 24 hours daily", "Closes Tue, Nov 5 at 8:00 PM"],
      },
      {
        id: "pdx-3",
        name: "Sellwood-Moreland Library Drop Box",
        addressLine: "7860 SE 13th Ave",
        cityStateZip: "Portland, OR 97202",
        type: "dropoff",
        lat: 45.4686,
        lng: -122.6528,
        distanceMiles: "2.4 mi",
        hours: ["Open 24 hours daily", "Closes Tue, Nov 5 at 8:00 PM"],
      },
      {
        id: "pdx-4",
        name: "Central Library Voting Assistance Center",
        addressLine: "801 SW 10th Ave",
        cityStateZip: "Portland, OR 97205",
        type: "election",
        lat: 45.5192,
        lng: -122.6831,
        distanceMiles: "2.1 mi",
        hours: ["Tue, Nov 5: 7:00 AM - 8:00 PM"],
      },
      {
        id: "pdx-5",
        name: "Hollywood Library Voter Service Site",
        addressLine: "4040 NE Tillamook St",
        cityStateZip: "Portland, OR 97212",
        type: "early",
        lat: 45.5374,
        lng: -122.6214,
        distanceMiles: "2.7 mi",
        hours: [
          "Oct 28 - Nov 4: 10:00 AM - 6:00 PM",
          "Tue, Nov 5: 7:00 AM - 8:00 PM",
        ],
      },
    ],
  },
  {
    id: "wantagh",
    label: "Wantagh, NY (11793)",
    voterAddress: "3291 Faye Lane, Wantagh, NY 11793",
    homeLat: 40.6836,
    homeLng: -73.5082,
    defaultZoom: 12,
    sites: [
      {
        id: "ny-1",
        name: "Wantagh High School",
        addressLine: "3297 Beltagh Ave",
        cityStateZip: "Wantagh, NY 11793",
        type: "election",
        lat: 40.6893,
        lng: -73.5135,
        distanceMiles: "0.5 mi",
        hours: ["Tue, Nov 5: 6:00 AM - 9:00 PM"],
      },
      {
        id: "ny-2",
        name: "Wantagh High School Ballot Drop Site",
        addressLine: "3297 Beltagh Ave",
        cityStateZip: "Wantagh, NY 11793",
        type: "dropoff",
        lat: 40.6881,
        lng: -73.5119,
        distanceMiles: "0.5 mi",
        hours: ["Tue, Nov 5: 6:00 AM - 9:00 PM"],
      },
      {
        id: "ny-3",
        name: "Wantagh Senior Center Early Voting",
        addressLine: "1150 Seamans Neck Rd",
        cityStateZip: "Wantagh, NY 11793",
        type: "early",
        lat: 40.6749,
        lng: -73.4959,
        distanceMiles: "1.1 mi",
        hours: [
          "Sat, Oct 26 - Sun, Nov 3: 9:00 AM - 6:00 PM",
          "Tue & Thu Extended: 10:00 AM - 8:00 PM",
        ],
      },
      {
        id: "ny-4",
        name: "Massapequa Town Hall South",
        addressLine: "977 Hicksville Rd",
        cityStateZip: "Massapequa, NY 11758",
        type: "early",
        lat: 40.6878,
        lng: -73.4658,
        distanceMiles: "2.3 mi",
        hours: [
          "Sat, Oct 26 - Sun, Nov 3: 9:00 AM - 6:00 PM",
          "Tue & Thu Extended: 10:00 AM - 8:00 PM",
        ],
      },
      {
        id: "ny-5",
        name: "Nassau County Board of Elections",
        addressLine: "240 Old Country Rd, 5th Floor",
        cityStateZip: "Mineola, NY 11501",
        type: "dropoff",
        lat: 40.7388,
        lng: -73.6368,
        distanceMiles: "7.8 mi",
        hours: ["Mon - Fri: 9:00 AM - 5:00 PM"],
      },
    ],
  },
  {
    id: "atlanta",
    label: "Atlanta, GA (30308)",
    voterAddress: "675 Ponce De Leon Ave NE, Atlanta, GA 30308",
    homeLat: 33.7725,
    homeLng: -84.3655,
    defaultZoom: 13,
    sites: [
      {
        id: "ga-1",
        name: "Ponce De Leon Library Advance Voting",
        addressLine: "980 Ponce De Leon Ave NE",
        cityStateZip: "Atlanta, GA 30306",
        type: "early",
        lat: 33.7741,
        lng: -84.3549,
        distanceMiles: "0.6 mi",
        hours: [
          "Mon - Sat: 7:00 AM - 7:00 PM",
          "Sun: 11:00 AM - 5:00 PM",
        ],
      },
      {
        id: "ga-2",
        name: "Ponce Library Official Absentee Drop Box",
        addressLine: "980 Ponce De Leon Ave NE",
        cityStateZip: "Atlanta, GA 30306",
        type: "dropoff",
        lat: 33.7734,
        lng: -84.3562,
        distanceMiles: "0.6 mi",
        hours: ["Available during Advance Voting hours inside polling location"],
      },
      {
        id: "ga-3",
        name: "Virginia-Highland Elementary Precinct 02A",
        addressLine: "774 Virginia Ave NE",
        cityStateZip: "Atlanta, GA 30306",
        type: "election",
        lat: 33.7819,
        lng: -84.3618,
        distanceMiles: "0.8 mi",
        hours: ["Tue, Nov 5: 7:00 AM - 7:00 PM"],
      },
      {
        id: "ga-4",
        name: "Park Tavern Piedmont Park Precinct",
        addressLine: "500 10th St NE",
        cityStateZip: "Atlanta, GA 30309",
        type: "election",
        lat: 33.7818,
        lng: -84.3698,
        distanceMiles: "0.7 mi",
        hours: ["Tue, Nov 5: 7:00 AM - 7:00 PM"],
      },
    ],
  },
];

const PIN_COLOR: Record<LocationType, string> = {
  early: "#9B499C",
  election: "#48A186",
  dropoff: "#444887",
};

const BADGE_META: Record<LocationType, { label: string; colorClass: string }> = {
  early: { label: "Early Vote", colorClass: "is-early" },
  election: { label: "Polling", colorClass: "is-election" },
  dropoff: { label: "Drop Off", colorClass: "is-dropoff" },
};

function makeHomeHtml(): string {
  return `
    <div class="vfp-home-pin" title="Voter Home Address">
      <svg viewBox="0 0 36 34" width="34" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 2L2 16.2H7.2V31.5H15.1V22.4H20.9V31.5H28.8V16.2H34L18 2Z" fill="#DC0C0C" stroke="#FFFFFF" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>
    </div>
  `;
}

function makePinHtml(color: string, active: boolean): string {
  const w = active ? 34 : 28;
  const h = active ? 44 : 36;
  return `
    <div class="vfp-teardrop-pin ${active ? "is-active" : ""}">
      <svg viewBox="0 0 32 42" width="${w}" height="${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 1.5C8.1 1.5 1.7 7.9 1.7 15.8C1.7 26.2 16 40.2 16 40.2C16 40.2 30.3 26.2 30.3 15.8C30.3 7.9 23.9 1.5 16 1.5Z" fill="${color}" stroke="#FFFFFF" stroke-width="2.4"/>
        <circle cx="16" cy="15.5" r="5.2" fill="#FFFFFF"/>
      </svg>
    </div>
  `;
}

function NavySwoopCheck() {
  return (
    <svg
      className="vfp-filter-check-svg"
      viewBox="0 0 21 22"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2.2 11.8L7.6 17.6C10.9 11.3 14.8 6.1 19.6 1.8"
        stroke="#1C113C"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TealCardSwoopCheck() {
  return (
    <svg
      className="vfp-card-check-svg"
      viewBox="0 0 43 44"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 23.5L15.8 35.5C22.4 22.8 30.2 12.1 40.2 3.2"
        stroke="#6DC1A7"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PollingFinder() {
  const [fixtureId, setFixtureId] = useState<string>("portland");
  const [filters, setFilters] = useState<Record<LocationType, boolean>>({
    early: true,
    election: true,
    dropoff: true,
  });
  const [selectedSiteId, setSelectedSiteId] = useState<string>("pdx-1");
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({
    "pdx-1": true,
    "ny-1": true,
    "ga-1": true,
  });

  const fixture = useMemo(
    () => FIXTURES.find((f) => f.id === fixtureId) ?? FIXTURES[0],
    [fixtureId],
  );

  const visibleSites = useMemo(
    () => fixture.sites.filter((s) => filters[s.type]),
    [fixture, filters],
  );

  const mapNodeRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const cardRefs = useRef<Record<string, HTMLLIElement | null>>({});

  useEffect(() => {
    const first = fixture.sites[0];
    if (first) setSelectedSiteId(first.id);
  }, [fixture]);

  useEffect(() => {
    if (!mapNodeRef.current || mapRef.current) return;

    const map = L.map(mapNodeRef.current, {
      center: [fixture.homeLat, fixture.homeLng],
      zoom: fixture.defaultZoom,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    layerGroupRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.setView([fixture.homeLat, fixture.homeLng], fixture.defaultZoom, {
      animate: true,
    });
  }, [fixture]);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const homeIcon = L.divIcon({
      className: "vfp-div-icon",
      html: makeHomeHtml(),
      iconSize: [34, 32],
      iconAnchor: [17, 16],
    });

    L.marker([fixture.homeLat, fixture.homeLng], {
      icon: homeIcon,
      zIndexOffset: 200,
      title: "Voter home address",
      alt: "Voter home address",
    })
      .bindPopup(
        `<div class="vfp-popup"><strong>VOTER HOME ADDRESS</strong><p>${fixture.voterAddress}</p></div>`,
      )
      .addTo(group);

    visibleSites.forEach((site) => {
      const isSelected = site.id === selectedSiteId;
      const pinIcon = L.divIcon({
        className: "vfp-div-icon",
        html: makePinHtml(PIN_COLOR[site.type], isSelected),
        iconSize: isSelected ? [34, 44] : [28, 36],
        iconAnchor: isSelected ? [17, 42] : [14, 34],
        popupAnchor: [0, -34],
      });

      const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
        fixture.voterAddress,
      )}&destination=${encodeURIComponent(
        `${site.addressLine}, ${site.cityStateZip}`,
      )}`;

      const marker = L.marker([site.lat, site.lng], {
        icon: pinIcon,
        zIndexOffset: isSelected ? 500 : 100,
        title: site.name,
        alt: site.name,
      })
        .bindPopup(
          `<div class="vfp-popup">
            <strong>${site.name}</strong>
            <p>${site.addressLine}<br/>${site.cityStateZip}</p>
            <a class="vfp-directions-btn" href="${directionsUrl}" target="_blank" rel="noopener noreferrer">Get Directions</a>
          </div>`,
        )
        .on("click", () => {
          setSelectedSiteId(site.id);
          cardRefs.current[site.id]?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        })
        .addTo(group);

      if (isSelected) {
        marker.openPopup();
      }
    });
  }, [fixture, visibleSites, selectedSiteId]);

  function toggleFilter(type: LocationType) {
    setFilters((prev) => ({ ...prev, [type]: !prev[type] }));
  }

  function selectSiteFromList(site: VotingSite) {
    setSelectedSiteId(site.id);
    mapRef.current?.panTo([site.lat, site.lng], { animate: true });
  }

  function resetView() {
    setFilters({ early: true, election: true, dropoff: true });
    if (fixture.sites[0]) setSelectedSiteId(fixture.sites[0].id);
    mapRef.current?.setView(
      [fixture.homeLat, fixture.homeLng],
      fixture.defaultZoom,
      { animate: true },
    );
  }

  return (
    <div className="vfp-stage-wrap">
      <div className="vfp-fixture-bar" role="group" aria-label="Sample voter address">
        <span className="vfp-fixture-label">Sample voter address:</span>
        <div className="vfp-fixture-pills">
          {FIXTURES.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`vfp-fixture-pill ${f.id === fixtureId ? "is-active" : ""}`}
              aria-pressed={f.id === fixtureId}
              onClick={() => setFixtureId(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="vfp-where-to-vote">
        <h3 className="vfp-hero-title">Voting Locations</h3>
        <p className="vfp-voter-sub">
          Showing official voting &amp; drop-off sites near{" "}
          <strong>{fixture.voterAddress}</strong>
        </p>

        <div className="vfp-map-wrapper">
          <div className="vfp-legend-box">
            <button
              type="button"
              className="vfp-reset-btn"
              onClick={resetView}
              aria-label="Reset map and location filters"
              title="Reset map to voter home address"
            >
              <svg viewBox="0 0 36 36" width="35" height="35" fill="none" aria-hidden="true">
                <circle cx="18" cy="18" r="16.5" stroke="currentColor" strokeWidth="2.6" />
                <path
                  d="M20.5 11.5L13.5 18L20.5 24.5"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="vfp-legend-keys" role="group" aria-label="Filter location types">
              {(
                [
                  { key: "early", label: "Early Voting", cls: "is-early" },
                  { key: "election", label: "Election Day", cls: "is-election" },
                  { key: "dropoff", label: "Drop Off", cls: "is-dropoff" },
                ] as const
              ).map(({ key, label, cls }) => {
                const on = filters[key];
                return (
                  <button
                    key={key}
                    type="button"
                    className={`vfp-filter-pill ${cls} ${on ? "is-checked" : "is-unchecked"}`}
                    aria-pressed={on}
                    onClick={() => toggleFilter(key)}
                  >
                    <span className="vfp-filter-box" aria-hidden="true">
                      {on && <NavySwoopCheck />}
                    </span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={mapNodeRef}
            className="vfp-map-canvas"
            role="application"
            aria-label="Map of voting and ballot drop-off locations"
          />
        </div>

        <div className="vfp-list-status" aria-live="polite">
          {visibleSites.length} {visibleSites.length === 1 ? "location" : "locations"} matching active filters
        </div>

        <ul className="vfp-location-scroll" aria-label="Voting locations list">
          {visibleSites.length === 0 ? (
            <li className="vfp-empty-card">
              All location categories are toggled off. Re-enable Early Voting,
              Election Day, or Drop Off above to view sites.
            </li>
          ) : (
            visibleSites.map((site) => {
              const isHighlighted = site.id === selectedSiteId;
              const isChecked = Boolean(checkedIds[site.id]);
              const badge = BADGE_META[site.type];
              return (
                <li
                  key={site.id}
                  ref={(el) => {
                    cardRefs.current[site.id] = el;
                  }}
                  className={`vfp-location-card ${isHighlighted ? "is-highlight" : ""}`}
                  onClick={() => selectSiteFromList(site)}
                >
                  <button
                    type="button"
                    className="vfp-card-checkbox"
                    aria-pressed={isChecked}
                    aria-label={`Bookmark ${site.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCheckedIds((prev) => ({
                        ...prev,
                        [site.id]: !prev[site.id],
                      }));
                      selectSiteFromList(site);
                    }}
                  >
                    {isChecked && <TealCardSwoopCheck />}
                  </button>

                  <div className="vfp-location-info">
                    <h4>
                      <button
                        type="button"
                        className="vfp-location-title-btn"
                        onClick={() => selectSiteFromList(site)}
                      >
                        {site.name}
                      </button>
                    </h4>
                    <p className="vfp-location-addr">
                      {site.addressLine}, {site.cityStateZip}{" "}
                      <span className="vfp-distance">· {site.distanceMiles}</span>
                    </p>
                    <div className="vfp-hours-block">
                      <span className="vfp-hours-heading">Hours:</span>
                      <ul className="vfp-hours-list">
                        {site.hours.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <span className={`vfp-location-badge ${badge.colorClass}`}>
                    {badge.label}
                  </span>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
