export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const query = req.url.split("?")[1] || "";
  const path = req.query.path || "";
  const url = `https://api.football-data.org/v4/${path}${query ? "?" + query : ""}`;

  try {
    const response = await fetch(url, {
      headers: { "X-Auth-Token": "e207092aa9e140b9a15db9b491333d20" },
    });
    const data = await response.json();
    res.status(response.status).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
