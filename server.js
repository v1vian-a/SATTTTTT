import express from 'express';
import fetch from 'node-fetch';

const app = express();
const PORT = 3001;
const API_KEY = "84231f19553a55413a691026f448729557e3ead5d58d9c90f734928d9ba41139";

// Serve static files from public
app.use(express.static('public'));

// API endpoint for image search
app.get('/api/search', async (req, res) => {
  const q = req.query.q || 'Marvel';
  
  try {
    const response = await fetch(
      `https://serpapi.com/search?engine=google_images&q=${encodeURIComponent(q)}&api_key=${API_KEY}`
    );
    
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: 'Failed to fetch images' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
