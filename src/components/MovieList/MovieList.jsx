import { Link, useLocation } from "react-router-dom";
import styles from "./MovieList.module.css";

function MovieList({ movies }) {
  const location = useLocation();

  return (
    <ul className={styles.list}>
      {movies.map((movie) => (
        <li className={styles.item} key={movie.id}>
          <Link
            className={styles.link}
            to={`/movies/${movie.id}`}
            state={{ from: location }}
          >
            {movie.poster_path ? (
              <img
                className={styles.image}
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={`${movie.title || movie.name} poster`}
                loading="lazy"
              />
            ) : (
              <div className={styles.placeholder}>No image</div>
            )}

            <div className={styles.content}>
              <h2 className={styles.title}>
                {movie.title || movie.name || "Untitled"}
              </h2>

              <p className={styles.date}>
                {movie.release_date || movie.first_air_date || "Unknown date"}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default MovieList;
