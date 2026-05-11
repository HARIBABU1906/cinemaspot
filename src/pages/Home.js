import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import banner1 from "../assets/banner/banner1.png";
import banner2 from "../assets/banner/banner2.png";
import banner3 from "../assets/banner/banner3.png";
import banner4 from "../assets/banner/banner4.png";
import banner5 from "../assets/banner/banner5.png";

import Layout from "../components/layout";
import MovieCard from "../components/MovieCard";
import { fetchMovies } from "../api/movieApi";

export default function Home() {
  const [district, setDistrict] = useState("All");
  const [language, setLanguage] = useState("All");
  const [search, setSearch] = useState("");
  const [moviesData, setMoviesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function loadMovies() {
      try {
        const data = await fetchMovies();
        setMoviesData(data);
      } catch (apiError) {
        setError(apiError?.response?.data?.message || "Unable to load movies");
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  const districts = useMemo(() => {
    const unique = Array.from(new Set(moviesData.map((movie) => movie.district)));
    return ["All", ...unique];
  }, [moviesData]);

  const languages = useMemo(() => {
    const unique = Array.from(new Set(moviesData.map((movie) => movie.language)));
    return ["All", ...unique];
  }, [moviesData]);

  const districtMovies =
    district === "All"
      ? moviesData
      : moviesData.filter((movie) => movie.district === district);

  const languageMovies =
    language === "All"
      ? districtMovies
      : districtMovies.filter((movie) => movie.language === language);

  const searchText = search.trim().toLowerCase();
  const filteredMovies = languageMovies.filter((movie) => {
    if (!searchText) {
      return true;
    }
    return (
      movie.name.toLowerCase().includes(searchText) ||
      movie.language.toLowerCase().includes(searchText)
    );
  });

  const releaseMovies = filteredMovies.slice(0, 8);

  const handleBook = (movie) => {
    navigate(`/theaters/${movie.id}`, { state: { movie } });
  };

  return (
    <Layout>
      <div className="container district-home">
        <div className="section-title-row">
          <h1 className="page-title">Movies Near You</h1>
          <span className="page-subtitle">Book tickets in seconds</span>
        </div>
        <Swiper
          className="banner-swiper"
          modules={[Autoplay]}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          loop
        >
          <SwiperSlide>
            <img src={banner1} alt="Banner One" className="banner-image" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={banner2} alt="Banner Two" className="banner-image" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={banner3} alt="Banner Three" className="banner-image" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={banner4} alt="Banner Four" className="banner-image" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={banner5} alt="Banner Fivve" className="banner-image" />
          </SwiperSlide>
        </Swiper>

        <div className="section-title-row">
          <h2 className="section-title">This Week&apos;s Releases</h2>
        </div>
        <div className="release-row">
          {releaseMovies.map((movie) => (
            <button
              key={`release-${movie.id}`}
              className="release-pill"
              type="button"
              onClick={() => handleBook(movie)}
            >
              {movie.name}
            </button>
          ))}
        </div>

        <div className="search-wrap">
          <input
            className="search-input"
            type="search"
            placeholder="Search for movies, language..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button className="secondary-btn" type="button" onClick={() => setSearch("")}>
            Clear
          </button>
        </div>

        <div className="chip-row">
          <span className="chip-label">District:</span>
          {districts.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip ${district === item ? "active" : ""}`}
              onClick={() => setDistrict(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="chip-row">
          <span className="chip-label">Language:</span>
          {languages.map((item) => (
            <button
              key={item}
              type="button"
              className={`chip ${language === item ? "active" : ""}`}
              onClick={() => setLanguage(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {loading ? <p>Loading movies...</p> : null}
        {error ? <p className="error-text">{error}</p> : null}
        <div className="grid movie-grid">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onBook={handleBook} />
          ))}
        </div>
        {!loading && !error && filteredMovies.length === 0 ? (
          <p className="page-subtitle">No movies match your filters right now.</p>
        ) : null}
      </div>
    </Layout>
  );
}
