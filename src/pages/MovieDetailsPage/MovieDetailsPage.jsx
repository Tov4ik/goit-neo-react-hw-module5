import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useParams,
} from "react-router-dom";
import clsx from "clsx";
import Loader from "../../components/Loader/Loader";
import { fetchMovieDetails } from "../../services/tmdb-api";
import styles from "./MovieDetailsPage.module.css";

function MovieDetailsPage() {
  const { movieId } = useParams();
  const location = useLocation();
  const backLinkRef = useRef(location.state?.from ?? "/movies");

  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovieDetails() {
      try {
        setIsLoading(true);
        setError("");

        const data = await fetchMovieDetails(movieId);
        setMovie(data);
      } catch {
        setError("Failed to load movie details. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }

    loadMovieDetails();
  }, [movieId]);

  const getAdditionalLinkClassName = ({ isActive }) =>
    clsx(styles.additionalLink, isActive && styles.active);

  return (
    <section className={styles.page}>
      <Link className={styles.backLink} to={backLinkRef.current}>
        ← Go back
      </Link>

      {isLoading && <Loader />}

      {error && <p className={styles.error}>{error}</p>}

      {!isLoading && !error && movie && (
        <>
          <div className={styles.details}>
            {movie.poster_path ? (
              <img
                className={styles.poster}
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={`${movie.title} poster`}
              />
            ) : (
              <div className={styles.placeholder}>No image</div>
            )}

            <div className={styles.content}>
              <h1 className={styles.title}>
                {movie.title}{" "}
                {movie.release_date && `(${movie.release_date.slice(0, 4)})`}
              </h1>

              <p className={styles.score}>
                User score: {Math.round(movie.vote_average * 10)}%
              </p>

              <h2 className={styles.subtitle}>Overview</h2>

              <p className={styles.overview}>
                {movie.overview || "No overview available."}
              </p>

              <h2 className={styles.subtitle}>Genres</h2>

              <p className={styles.genres}>
                {movie.genres?.length
                  ? movie.genres.map((genre) => genre.name).join(", ")
                  : "No genre information."}
              </p>
            </div>
          </div>

          <div className={styles.additional}>
            <h2 className={styles.additionalTitle}>Additional information</h2>

            <nav className={styles.additionalNavigation}>
              <NavLink className={getAdditionalLinkClassName} to="cast">
                Cast
              </NavLink>

              <NavLink className={getAdditionalLinkClassName} to="reviews">
                Reviews
              </NavLink>
            </nav>
          </div>

          <Outlet />
        </>
      )}
    </section>
  );
}

export default MovieDetailsPage;
