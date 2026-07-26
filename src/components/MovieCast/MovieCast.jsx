import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../Loader/Loader";
import { fetchMovieCredits } from "../../services/tmdb-api";
import styles from "./MovieCast.module.css";

function MovieCast() {
  const { movieId } = useParams();

  const [cast, setCast] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovieCast() {
      try {
        setIsLoading(true);
        setError("");

        const data = await fetchMovieCredits(movieId);
        setCast(data);
      } catch {
        setError("Failed to load cast information.");
      } finally {
        setIsLoading(false);
      }
    }

    loadMovieCast();
  }, [movieId]);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <p className={styles.error}>{error}</p>;
  }

  if (cast.length === 0) {
    return (
      <p className={styles.message}>
        We do not have cast information for this movie.
      </p>
    );
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Cast</h2>

      <ul className={styles.list}>
        {cast.map((actor) => (
          <li className={styles.item} key={actor.cast_id || actor.id}>
            {actor.profile_path ? (
              <img
                className={styles.image}
                src={`https://image.tmdb.org/t/p/w300${actor.profile_path}`}
                alt={actor.name}
                loading="lazy"
              />
            ) : (
              <div className={styles.placeholder}>No photo</div>
            )}

            <div className={styles.content}>
              <h3 className={styles.name}>{actor.name}</h3>
              <p className={styles.character}>
                Character: {actor.character || "Unknown"}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MovieCast;
