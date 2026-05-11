import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import Layout from "../components/layout";
import TheaterCard from "../components/TheaterCard";
import { fetchMovies } from "../api/movieApi";

export default function TheaterPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function loadMovies() {
      try {
        const data = await fetchMovies();
        setMovies(data);
      } catch (error) {
        setMovies([]);
      }
    }

    if (!state?.movie) {
      loadMovies();
    }
  }, [state]);

  const movie = useMemo(() => {
    if (state?.movie) {
      return state.movie;
    }
    return movies.find((item) => String(item.id) === String(id));
  }, [id, state, movies]);

  if (!movie) {
    return (
      <Layout>
        <div className="container">
          <p>Movie not found.</p>
        </div>
      </Layout>
    );
  }

  const onPickTime = (theater, showTime) => {
    navigate(`/seats/${movie.id}`, {
      state: {
        movie,
        theater,
        showTime,
      },
    });
  };

  return (
    <Layout>
      <div className="container">
        <h2 className="page-title">Select Theater and Time</h2>
        <p className="page-subtitle">
          {movie.name} - {movie.district}
        </p>
        <div className="trailer-wrap">
          <iframe
            src={`https://www.youtube.com/embed/${movie.trailerId}`}
            title={`${movie.name} trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <div className="theater-list">
          {movie.theaters.map((theater) => (
            <TheaterCard
              key={`${movie.id}-${theater.name}`}
              theater={theater}
              onPickTime={onPickTime}
            />
          ))}
        </div>
      </div>
    </Layout>
  );
}
