const TOKEN = Deno.env.get("CLASH_TOKEN");
const CLAN_TAG = (Deno.env.get("CLAN_TAG") || "").replace("#", "").toUpperCase();
const API = "https://proxy.royaleapi.dev/v1";

async function cr(path) {
  const r = await fetch(API + path, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  const text = await r.text();
  return new Response(text, {
    status: r.status,
    headers: { "content-type": "application/json" },
  });
}

Deno.serve((req) => {
  const url = new URL(req.url);

  if (url.pathname === "/health") {
    return Response.json({ ok: true });
  }

  if (url.pathname === "/clan/current") {
    return cr(`/clans/%23${CLAN_TAG}`);
  }

  if (url.pathname === "/clan/current/members") {
    return cr(`/clans/%23${CLAN_TAG}/members`);
  }

  if (url.pathname === "/clan/current/war") {
    return cr(`/clans/%23${CLAN_TAG}/currentriverrace`);
  }

  return new Response("Not found", { status: 404 });
});
