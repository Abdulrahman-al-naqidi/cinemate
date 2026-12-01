const BASE =
  import.meta.env.VITE_TMDB_BASE || "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export const posterUrl = (path, size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

async function request(endpoint, signal) {
  const response = await fetch(`${BASE}${endpoint}`, {
    signal,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      Accept: "application/json",
    },
  });
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }
  return response.json();
}

export const getPopular = (signal) =>
  request("/movie/popular", signal).then((d) => d.results);

export const getMovie = (id, signal) => request(`/movie/${id}`, signal);
