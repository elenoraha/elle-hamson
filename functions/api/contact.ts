import type { Env } from "../env";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body: unknown, status = 200) {
  return Response.json(body, { status });
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const origin = request.headers.get("Origin");
  const expected = new URL(request.url).origin;
  if (origin !== expected) {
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
  if (typeof data.company === "string" && data.company.trim() !== "") {
    return json({ ok: true }, 201);
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (name.length < 1 || name.length > 80) {
    return json({ error: "Add your name." }, 400);
  }
  if (!EMAIL.test(email) || email.length > 200) {
    return json({ error: "Add a valid email address." }, 400);
  }
  if (message.length < 1 || message.length > 4000) {
    return json({ error: "Write a message." }, 400);
  }

  await env.DB.prepare(
    "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
  )
    .bind(name, email, message)
    .run();

  return json({ ok: true }, 201);
};
