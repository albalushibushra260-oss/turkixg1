const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));
app.get("/api/channel", async (_req, res) => {
  try {
    const response = await fetch("https://kick.com/api/v2/channels/turkixg1", {
      headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/json" }
    });
    if (!response.ok) throw new Error("Kick API unavailable");
    const data = await response.json();
    const live = data.livestream || null;
    res.json({
      ok: true,
      live: !!live,
      viewers: live?.viewer_count ?? 0,
      followers: data.followers_count ?? null,
      title: live?.session_title || "",
      category: live?.categories?.[0]?.name || ""
    });
  } catch {
    res.json({ ok: false, live: null, viewers: null, followers: null });
  }
});
app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, "0.0.0.0", () => console.log(`TURKIXG1 site running on ${PORT}`));