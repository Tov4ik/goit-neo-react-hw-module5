import styles from "./Loader.module.css";

function Loader() {
  return (
    <div className={styles.wrapper} role="status" aria-label="Loading">
      <span className={styles.loader}></span>
      <p className={styles.text}>Loading...</p>
    </div>
  );
}

export default Loader;
