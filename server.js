const express = require("express");
const app = express();

const PORT = process.env.PORT || 10000;
const TOKEN = process.env.CLASH_TOKEN;
const CLAN_TAG = (process.env.CLAN_TAG || "").replace("#", "").toUpperCase();
const API = "https://proxy.royaleapi.dev/v1";

async function cr(path) {
  const r = await fetch(API + path, {
    headers: { Authorization: `Bearer ${TOKEN}` }
  });
  const data = await r.json();
  if (!r.ok) throw new Error(JSON.stringify(data));
  return data;
}

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/clan/current", async (_req, res) => {
  try {
    const data = await cr(`/clans/%23${CLAN_TAG}`);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: String(e.message || e) });
  }
});

app.get("/clan/current/members", async (_req, res) => {
  try {
    const data = await cr(`/clans/%23${CLAN_TAG}/members`);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: String(e.message || e) });
  }
});

app.get("/clan/current/war", async (_req, res) => {
  try {
    const data = await cr(`/clans/%23${CLAN_TAG}/currentriverrace`);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: String(e.message || e) });
  }
});

app.listen(PORT, () => console.log("running"));
