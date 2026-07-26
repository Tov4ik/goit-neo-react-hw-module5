import axios from "axios";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    accept: "application/json",
  },
  params: {
    language: "en-US",
  },
});

export async function fetchTrendingMovies() {
  const response = await api.get("/trending/movie/day");
  return response.data.results;
}

export async function fetchMoviesByQuery(query) {
  const response = await api.get("/search/movie", {
    params: {
      query,
      include_adult: false,
    },
  });

  return response.data.results;
}

export async function fetchMovieDetails(movieId) {
  const response = await api.get(`/movie/${movieId}`);
  return response.data;
}

export async function fetchMovieCredits(movieId) {
  const response = await api.get(`/movie/${movieId}/credits`);
  return response.data.cast;
}

export async function fetchMovieReviews(movieId) {
  const response = await api.get(`/movie/${movieId}/reviews`);
  return response.data.results;
}
