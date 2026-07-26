import { useEffect, useState } from "react";
import Loader from "../../components/Loader/Loader";
import MovieList from "../../components/MovieList/MovieList";
import { fetchTrendingMovies } from "../../services/tmdb-api";
import styles from "./HomePage.module.css";

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadTrendingMovies() {
      try {
        setIsLoading(true);
        setError("");

        const data = await fetchTrendingMovies();
        setMovies(data);
      } catch {
        setError("Failed to load trending movies. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }

    loadTrendingMovies();
  }, []);

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Trending today</h1>

      {isLoading && <Loader />}

      {error && <p className={styles.error}>{error}</p>}

      {!isLoading && !error && movies.length > 0 && (
        <MovieList movies={movies} />
      )}

      {!isLoading && !error && movies.length === 0 && (
        <p className={styles.message}>No trending movies found.</p>
      )}
    </section>
  );
}

export default HomePage;
