export default async function handler(req, res) {
  const API_KEY = "84231f19553a55413a691026f448729557e3ead5d58d9c90f734928d9ba41139";

  const search = req.query.search || "Marvel";
  const genre = req.query.genre || "";

  try {
    const query = `${search} ${genre}`;

    const response = await fetch(
      `https://serpapi.com/search?engine=google&q=${encodeURIComponent(
        query
      )}&gl=us&hl=en&api_key=${API_KEY}`
    );

    const data = await response.json();

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      error: "Failed",
    });
  }
}