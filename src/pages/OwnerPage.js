import { useEffect, useState } from "react";
import Layout from "../components/layout";
import { fetchOwnerShows } from "../api/movieApi";

export default function OwnerPage() {
  const [shows, setShows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadShows() {
      try {
        const data = await fetchOwnerShows();
        setShows(data);
      } catch (apiError) {
        setError(apiError?.response?.data?.message || "Unable to load owner data");
      }
    }

    loadShows();
  }, []);

  return (
    <Layout>
      <div className="container">
        <h2 className="page-title">Theater Owner Panel</h2>
        {error ? <p className="error-text">{error}</p> : null}
        {!error && shows.length === 0 ? <p>No assigned shows.</p> : null}
        <div className="theater-list">
          {shows.map((show, index) => (
            <article key={`${show.movie_name}-${show.theater_name}-${show.show_time}-${index}`} className="theater-card">
              <h4>{show.movie_name}</h4>
              <p>{show.language} | {show.district}</p>
              <p>Theater: {show.theater_name}</p>
              <p>Show Time: {show.show_time}</p>
            </article>
          ))}
        </div>
      </div>
    </Layout>
  );
}
