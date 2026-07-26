import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../Loader/Loader";
import { fetchMovieReviews } from "../../services/tmdb-api";
import styles from "./MovieReviews.module.css";

function MovieReviews() {
  const { movieId } = useParams();

  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMovieReviews() {
      try {
        setIsLoading(true);
        setError("");

        const data = await fetchMovieReviews(movieId);
        setReviews(data);
      } catch {
        setError("Failed to load movie reviews.");
      } finally {
        setIsLoading(false);
      }
    }

    loadMovieReviews();
  }, [movieId]);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <p className={styles.error}>{error}</p>;
  }

  if (reviews.length === 0) {
    return (
      <p className={styles.message}>
        We do not have any reviews for this movie.
      </p>
    );
  }

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Reviews</h2>

      <ul className={styles.list}>
        {reviews.map((review) => (
          <li className={styles.item} key={review.id}>
            <h3 className={styles.author}>
              Author: {review.author || "Anonymous"}
            </h3>

            <p className={styles.content}>{review.content}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MovieReviews;
