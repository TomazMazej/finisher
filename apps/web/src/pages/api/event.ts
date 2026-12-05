import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { logEvent } from "../../lib/server/orders";
import { json } from "../../lib/server/http";

export const prerender = false;

// Only steps that happen in the browser. checkout_start and purchase are logged by the server.
const CLIENT_EVENTS = new Set(["landing_view", "generator_start"]);

/** Funnel step from the browser. No IP and no visitor ID are stored. */
export const POST: APIRoute = async ({ request }) => {
  const text = await request.text();
  if (text.length > 200) return json({ ok: false }, 413);
  let body: { name?: unknown; lang?: unknown };
  try {
    body = JSON.parse(text);
  } catch {
    return json({ ok: false }, 400);
  }
  const name = typeof body.name === "string" ? body.name : "";
  if (!CLIENT_EVENTS.has(name)) return json({ ok: false }, 400);
  const lang = body.lang === "sl" || body.lang === "en" ? body.lang : undefined;
  await logEvent(env.DB, name as "landing_view" | "generator_start", lang);
  return json({ ok: true });
};
