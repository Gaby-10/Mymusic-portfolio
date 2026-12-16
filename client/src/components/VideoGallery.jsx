
import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import VideoCard from "./VideoCard";



function VideoGallery() {

  const [videos, setVideos] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/videos");
        const data = await response.json();

        if (data.success) {
          setVideos(data.videos);
        }
      } catch (error) {
        console.error("Error fetching videos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []); 

  const visibleVideos = videos.slice(0, visibleCount);

  return (
    <section className="video-section" id="videos">
      <div className="section-heading">
        <div>
          <p className="section-eyebrow">
            A COLLECTION OF SOUNDS
          </p>

          <h2>
            My <span>Acoustic</span> Covers.
          </h2>

          <p className="section-description">
            Songs I love, performed in my own little way.
          </p>
        </div>

        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noreferrer"
          className="view-all"
        >
          More on Instagram
          <ArrowUpRight size={17} />
        </a>
      </div>

      {loading ? (
        <p>Loading videos...</p>
      ) :(

      <div className="video-grid">
        {visibleVideos.map((video) => (
          <VideoCard
            key={video._id}
            video={video}
          />
        ))}
      </div> 
    )}

      {visibleCount < videos.length && (
        <button
          className="load-more"
          onClick={() =>
            setVisibleCount((prev) => prev + 6)
          }
        >
          Load More Videos
        </button>
      )}
    </section>
  );
}

export default VideoGallery;
