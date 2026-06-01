export default async function handler(req, res) {
  const query = req.query.q;

  try {
    const response = await fetch(
      `https://serpapi.com/search.json?engine=google_images&q=${encodeURIComponent(
        query
      )}&api_key=${process.env.SERPAPI_KEY}`
    );

    const data = await response.json();

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch images",
    });
  }
}