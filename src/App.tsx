import { useState } from "react";
import "./App.css";

interface ImageResult {
  original: string;
  title: string;
  link: string;
  source: string;
}

function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState<ImageResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] =
    useState<ImageResult | null>(null);

  const trending = [
    "Nature",
    "Space",
    "Tokyo",
    "Architecture",
    "Gaming",
    "Cars",
  ];

  const searchImages = async (
    searchTerm = query
  ) => {
    if (!searchTerm.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
  `/api/search?q=${encodeURIComponent(
    searchTerm
  )}`
);

      const data = await response.json();

      setImages(
        data.images_results?.slice(0, 30) || []
      );

      setQuery(searchTerm);
    } catch (err) {
      console.error(err);
      alert("Error fetching images");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="orb orb1"></div>
      <div className="orb orb2"></div>
      <div className="orb orb3"></div>

      <header className="hero">
        <div className="badge">
           Powered by SerpAPI
        </div>

        <h1 className="title">
          LENSCAPE 
        </h1>

        <p className="subtitle">
          Discover visuals from
          around the world
        </p>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search anything..."
            value={query}
            onChange={(e) =>
              setQuery(e.target.value)
            }
            onKeyDown={(e) =>
              e.key === "Enter" &&
              searchImages()
            }
          />

          <button
            onClick={() => searchImages()}
          >
            Search
          </button>
        </div>

        <div className="trending">
          {trending.map((item) => (
            <button
              key={item}
              onClick={() =>
                searchImages(item)
              }
            >
              {item}
            </button>
          ))}
        </div>
      </header>

      {loading && (
        <div className="loader">
          <div className="spinner"></div>
          <p>
            Exploring the visual
            universe...
          </p>
        </div>
      )}

      <div className="gallery">
        {images.map((image, index) => (
          <div
            key={index}
            className="card"
            onClick={() =>
              setSelectedImage(image)
            }
          >
            <img
              src={image.original}
              alt={image.title}
            />

            <div className="card-content">
              <h3>
                {image.title ||
                  "Untitled"}
              </h3>

              <p>
                {image.source ||
                  "Unknown"}
              </p>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="modal"
          onClick={() =>
            setSelectedImage(null)
          }
        >
          <div
            className="modal-content"
            onClick={(e) =>
              e.stopPropagation()
            }
          >
            <img
              src={
                selectedImage.original
              }
              alt={selectedImage.title}
            />

            <h2>
              {selectedImage.title}
            </h2>

            <p>
              {selectedImage.source}
            </p>

            <a
              href={selectedImage.link}
              target="_blank"
              rel="noreferrer"
            >
              Open Source
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;