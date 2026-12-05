import type { Preview, PreviewRequest } from "./types";

/** Korak lijaka iz brskalnika. Napaka se ignorira, keepalive pošlje tudi ob odhodu s strani. */
export function trackEvent(name: "landing_view" | "generator_start", lang: string): void {
  try {
    void fetch("/api/event", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, lang }),
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

export async function fetchPreview(req: PreviewRequest, signal?: AbortSignal): Promise<Preview> {
  try {
    const res = await fetch("/api/preview", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(req),
      signal,
    });
    const data = (await res.json()) as Preview;
    return data;
  } catch (e) {
    if ((e as Error).name === "AbortError") throw e;
    return { ok: false, error: "NETWORK" };
  }
}
