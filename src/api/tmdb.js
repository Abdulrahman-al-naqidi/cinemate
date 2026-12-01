const BASE =
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_TMDB_BASE ||
  "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;
const API_KEY = import.meta.env.VITE_API_KEY;

const IMAGE_BASE = "https://image.tmdb.org/t/p";

export const imageUrl = (path, size = "w500") =>
  path ? `${IMAGE_BASE}/${size}${path}` : null;

export const posterUrl = (path, size = "w500") => imageUrl(path, size);

async function request(endpoint, signal) {
  const url = new URL(`${BASE}${endpoint}`);
  if (!TOKEN && API_KEY) url.searchParams.set("api_key", API_KEY);

  const response = await fetch(url, {
    signal,
    headers: TOKEN
      ? { Authorization: `Bearer ${TOKEN}`, Accept: "application/json" }
      : { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

export const getPopular = (signal) =>
  request("/movie/popular", signal).then((d) => d.results);

export const getMovie = (id, signal) => request(`/movie/${id}`, signal);

export const getMovieDetails = (id, signal) =>
  request(
    `/movie/${id}?append_to_response=credits,videos,recommendations`,
    signal
  );
