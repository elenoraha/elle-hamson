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
  ('voter-formation-project', 'Voter Formation Project', 'Election infrastructure, a multilingual registration tool, and the team that kept it up.', 'private', 1),
  ('wordchain', 'Wordchain', 'A daily word-chain game. The interface is live. The repository stays private.', 'private', 2),
  ('skin-perry', 'Skin Perry', 'A two-page campaign site built like a product landing page.', 'private', 3),
  ('authentic', 'Campaign sites', 'National and state campaign websites, a shared platform, and a faster way to ship them.', 'public', 4),
  ('community-tech-alliance', 'Community Tech Alliance', 'Partner data tools, client applications, and an agent over a semantic layer.', 'private', 5),
  ('onpoint', 'OnPoint', 'Interactive tools and data visualizations for a credit union.', 'public', 6);
