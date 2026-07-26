import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Loader from "../../components/Loader/Loader";
import MovieList from "../../components/MovieList/MovieList";
import { fetchMoviesByQuery } from "../../services/tmdb-api";
import styles from "./MoviesPage.module.css";

function MoviesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") ?? "";

  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(Boolean(query));

  useEffect(() => {
    if (!query) {
      setMovies([]);
      setHasSearched(false);
      return;
    }

    async function loadMovies() {
      try {
        setIsLoading(true);
        setError("");
        setHasSearched(true);

        const data = await fetchMoviesByQuery(query);
        setMovies(data);
      } catch {
        setError("Failed to search movies. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }

    loadMovies();
  }, [query]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const value = form.elements.query.value.trim();

    if (!value) {
      setSearchParams({});
      setMovies([]);
      setHasSearched(false);
      return;
    }

    setSearchParams({ query: value });
    form.reset();
  };

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Search movies</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
          type="text"
          name="query"
          defaultValue={query}
          autoComplete="off"
          placeholder="Enter movie title"
          aria-label="Movie title"
        />

        <button className={styles.button} type="submit">
          Search
        </button>
      </form>

      {isLoading && <Loader />}

      {error && <p className={styles.error}>{error}</p>}

      {!isLoading && !error && movies.length > 0 && (
        <MovieList movies={movies} />
      )}

      {!isLoading && !error && hasSearched && movies.length === 0 && (
        <p className={styles.message}>
          No movies found for “{query}”. Try another search.
        </p>
      )}
    </section>
  );
}

export default MoviesPage;
