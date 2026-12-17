CREATE TABLE IF NOT EXISTS contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS projects (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  visibility TEXT NOT NULL CHECK (visibility IN ('private', 'public')),
  sort_order INTEGER NOT NULL
);

INSERT OR REPLACE INTO projects (slug, title, summary, visibility, sort_order) VALUES
  ('uw-wordchain', 'UW WordChain', 'Daily SMS-driven word game designed from wireframes and built end-to-end with Next.js, Supabase, Twilio, and Resend.', 'private', 1),
  ('scott-perry-skincare', 'Scott Perry Skincare', 'Satirical DTC skincare storefront and itemized tariff receipt built as a PA-10 congressional campaign site.', 'private', 2),
  ('campaign-and-credit-union-sites', 'Accessible Websites (Ilhan Omar, Adam Schiff, OnPoint)', 'High-traffic campaign and financial platforms engineered with WCAG 2.1 AA / ADA compliance at the center.', 'public', 3),
  ('senate-majority-map', 'Senate Majority PAC Delegation Map', 'Interactive 50-state SVG delegation and 2028 race tracker with full keyboard and screen-reader operability.', 'public', 4),
  ('vfp-polling-finder', 'Voter Formation Project Polling Location Finder', 'Geospatial Early Voting, Election Day, and Ballot Drop-Off lookup built for millions of election-season users.', 'private', 5),
  ('community-tech-alliance', 'Community Tech Alliance Data & Agent Infrastructure', 'Partner data pipelines in Airflow, B2B React/Django applications, and an AI data agent on Google ADK and MCP over Cube.', 'private', 6);
