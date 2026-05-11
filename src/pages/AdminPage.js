import { useEffect, useState } from "react";
import Layout from "../components/layout";
import {
  addMovie,
  deleteMovie,
  fetchAdminBookings,
  fetchMovies,
  updateMovie,
} from "../api/movieApi";

const initialForm = {
  name: "",
  language: "Tamil",
  district: "Chennai",
  description: "",
  rating: "7.0",
  trailerId: "",
  poster: "",
  theater: "",
  showTimes: "",
};

function toPayload(form) {
  const times = form.showTimes
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    times,
    payload: {
      name: form.name,
      language: form.language,
      district: form.district,
      description: form.description,
      rating: Number(form.rating),
      trailerId: form.trailerId,
      poster: form.poster,
      theaters: [{ name: form.theater, times }],
    },
  };
}

export default function AdminPage() {
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [movies, setMovies] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const loadData = async () => {
    setLoading(true);
    setError("");
    try {
      const [moviesData, bookingsData] = await Promise.all([fetchMovies(), fetchAdminBookings()]);
      setMovies(moviesData);
      setBookings(bookingsData);
    } catch (apiError) {
      setError(apiError?.response?.data?.message || "Unable to load admin data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleEdit = (movie) => {
    const firstTheater = movie.theaters?.[0];
    setEditingId(movie.id);
    setForm({
      name: movie.name || "",
      language: movie.language || "",
      district: movie.district || "",
      description: movie.description || "",
      rating: String(movie.rating ?? ""),
      trailerId: movie.trailerId || "",
      poster: movie.poster || "",
      theater: firstTheater?.name || "",
      showTimes: firstTheater?.times?.join(", ") || "",
    });
    setMessage("");
    setError("");
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(initialForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");
    setSubmitting(true);

    const { times, payload } = toPayload(form);
    if (!times.length) {
      setError("Add at least one show time.");
      setSubmitting(false);
      return;
    }

    try {
      if (editingId) {
        await updateMovie(editingId, payload);
        setMessage("Movie updated successfully.");
      } else {
        await addMovie(payload);
        setMessage("Movie added successfully.");
      }
      resetForm();
      await loadData();
    } catch (apiError) {
      setError(apiError?.response?.data?.message || "Unable to save movie.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (movie) => {
    const shouldDelete = window.confirm(
      `Remove "${movie.name}"? This will also remove related bookings.`
    );
    if (!shouldDelete) {
      return;
    }

    setMessage("");
    setError("");
    try {
      await deleteMovie(movie.id);
      if (editingId === movie.id) {
        resetForm();
      }
      setMessage("Movie removed successfully.");
      await loadData();
    } catch (apiError) {
      setError(apiError?.response?.data?.message || "Unable to remove movie.");
    }
  };

  return (
    <Layout>
      <div className="container">
        <h2 className="page-title">Admin Panel</h2>
        <p className="page-subtitle">Manage movies and view customer bookings.</p>

        <div className="summary-card">
          <h3 className="section-title">{editingId ? "Edit Movie" : "Add Movie"}</h3>
          <form className="summary-card" onSubmit={handleSubmit}>
            <label>Movie Name</label>
            <input
              className="search-input"
              value={form.name}
              onChange={(event) => handleChange("name", event.target.value)}
              required
            />

            <label>Language</label>
            <input
              className="search-input"
              value={form.language}
              onChange={(event) => handleChange("language", event.target.value)}
              required
            />

            <label>District</label>
            <input
              className="search-input"
              value={form.district}
              onChange={(event) => handleChange("district", event.target.value)}
              required
            />

            <label>Description</label>
            <textarea
              className="search-input"
              value={form.description}
              onChange={(event) => handleChange("description", event.target.value)}
              required
            />

            <label>Rating</label>
            <input
              className="search-input"
              type="number"
              step="0.1"
              min="0"
              max="10"
              value={form.rating}
              onChange={(event) => handleChange("rating", event.target.value)}
              required
            />

            <label>Trailer ID (YouTube)</label>
            <input
              className="search-input"
              value={form.trailerId}
              onChange={(event) => handleChange("trailerId", event.target.value)}
              required
            />

            <label>Poster URL</label>
            <input
              className="search-input"
              value={form.poster}
              onChange={(event) => handleChange("poster", event.target.value)}
              required
            />

            <label>Theater Name</label>
            <input
              className="search-input"
              value={form.theater}
              onChange={(event) => handleChange("theater", event.target.value)}
              required
            />

            <label>Show Times (comma separated)</label>
            <input
              className="search-input"
              value={form.showTimes}
              onChange={(event) => handleChange("showTimes", event.target.value)}
              placeholder="10:00 AM, 07:00 PM"
              required
            />

            {error ? <p className="error-text">{error}</p> : null}
            {message ? <p className="success-text">{message}</p> : null}
            <div className="time-row">
              <button className="primary-btn" type="submit" disabled={submitting}>
                {submitting ? "Saving..." : editingId ? "Update Movie" : "Add Movie"}
              </button>
              {editingId ? (
                <button className="secondary-btn" type="button" onClick={resetForm}>
                  Cancel Edit
                </button>
              ) : null}
            </div>
          </form>
        </div>

        <div className="summary-card">
          <h3 className="section-title">Movies</h3>
          {loading ? <p>Loading movies...</p> : null}
          {!loading && movies.length === 0 ? <p className="page-subtitle">No movies found.</p> : null}
          <div className="admin-list">
            {movies.map((movie) => (
              <article className="ticket-card" key={movie.id}>
                <p>
                  <strong>{movie.name}</strong> ({movie.language})
                </p>
                <p>
                  {movie.district} | Rating {movie.rating}/10
                </p>
                <p>{movie.theaters?.[0]?.name || "No theater"} </p>
                <div className="time-row">
                  <button className="secondary-btn" type="button" onClick={() => handleEdit(movie)}>
                    Edit
                  </button>
                  <button className="primary-btn" type="button" onClick={() => handleDelete(movie)}>
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="summary-card">
          <h3 className="section-title">Customer Bookings</h3>
          {loading ? <p>Loading bookings...</p> : null}
          {!loading && bookings.length === 0 ? (
            <p className="page-subtitle">No bookings yet.</p>
          ) : null}
          <div className="admin-list">
            {bookings.map((booking) => (
              <article className="ticket-card" key={booking.bookingCode}>
                <p>
                  <strong>{booking.movieName}</strong> - {booking.bookingCode}
                </p>
                <p>
                  Customer: {booking.customerName} ({booking.customerUserId})
                </p>
                <p>
                  {booking.district} | {booking.theater} | {booking.showTime}
                </p>
                <p>Seats: {booking.seats.join(", ")}</p>
                <p>
                  Date: {booking.bookingDate} | Amount: Rs.{booking.amount}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
