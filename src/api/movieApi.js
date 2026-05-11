import api from "./client";

export async function login(payload) {
  const response = await api.post("/auth/login", payload);
  return response.data;
}

export async function register(payload) {
  const response = await api.post("/auth/register", payload);
  return response.data;
}

export async function fetchMovies() {
  const response = await api.get("/movies");
  return response.data;
}

export async function addMovie(payload) {
  const response = await api.post("/movies", payload);
  return response.data;
}

export async function updateMovie(id, payload) {
  const response = await api.put(`/movies/${id}`, payload);
  return response.data;
}

export async function deleteMovie(id) {
  const response = await api.delete(`/movies/${id}`);
  return response.data;
}

export async function fetchAdminBookings() {
  const response = await api.get("/admin/bookings");
  return response.data;
}

export async function fetchOwnerShows() {
  const response = await api.get("/owner/shows");
  return response.data;
}

export async function fetchBookedSeats({ movieId, theater, showTime }) {
  const response = await api.get("/shows/seats", {
    params: { movieId, theater, showTime },
  });
  return response.data;
}

export async function createBooking(payload) {
  const response = await api.post("/bookings", payload);
  return response.data;
}

export async function fetchBooking(id) {
  const response = await api.get(`/bookings/${id}`);
  return response.data;
}
