// Cloudflare Worker: serves the built site from ./dist and handles the
// contact form at POST /api/contact.

export interface Env {
  ASSETS: Fetcher;
  /** Optional until the D1 database is created and bound in wrangler.toml. */
  DB?: D1Database;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_EMAIL = "admin@ellehamson.com";

const TOPIC_LABELS: Record<string, string> = {
  job: "Full-time role",
  contract: "Contract project",
  other: "Other",
};

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

async function handleContact(request: Request, env: Env): Promise<Response> {
  const origin = request.headers.get("Origin");
  if (origin !== new URL(request.url).origin) {
    return json({ error: "That request came from somewhere else." }, 403);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Send a name, email, and message." }, 400);
  }
  if (!payload || typeof payload !== "object") {
    return json({ error: "Send a name, email, and message." }, 400);
  }

  const data = payload as Record<string, unknown>;
  // Honeypot field: real people never fill it in.
  if (typeof data.company === "string" && data.company.trim() !== "") {
    return json({ ok: true }, 201);
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const body = typeof data.message === "string" ? data.message.trim() : "";
  const topic =
    typeof data.topic === "string" && TOPIC_LABELS[data.topic]
      ? TOPIC_LABELS[data.topic]
      : TOPIC_LABELS.other;

  if (name.length < 1 || name.length > 80) {
    return json({ error: "Add your name." }, 400);
  }
  if (!EMAIL_PATTERN.test(email) || email.length > 200) {
    return json({ error: "Add a valid email address." }, 400);
  }
  if (body.length < 1 || body.length > 4000) {
    return json({ error: "Write a message." }, 400);
  }

  if (!env.DB) {
    return json(
      { error: `The form isn't connected yet. Please email me at ${CONTACT_EMAIL}.` },
      503,
    );
  }

  // The topic goes at the start of the message so the table needs no new column.
  await env.DB.prepare("INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)")
    .bind(name, email, `[${topic}] ${body}`)
    .run();

  return json({ ok: true }, 201);
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return json({ error: "Method not allowed." }, 405);
      }
      return handleContact(request, env);
    }
    if (url.pathname.startsWith("/api/")) {
      return json({ error: "Not found." }, 404);
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
