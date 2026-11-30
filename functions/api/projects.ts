import type { Env } from "../env";

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const { results } = await env.DB.prepare(
    "SELECT slug, title, summary, visibility, sort_order FROM projects ORDER BY sort_order",
  ).all();

  return Response.json(
    { projects: results },
    {
      headers: {
        "cache-control": "public, max-age=60",
      },
    },
  );
};
