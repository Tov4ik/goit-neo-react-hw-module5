import clsx from "clsx";
import { NavLink } from "react-router-dom";
import styles from "./Navigation.module.css";

function Navigation() {
  const getLinkClassName = ({ isActive }) =>
    clsx(styles.link, isActive && styles.active);

  return (
    <header className={styles.header}>
      <nav className={styles.navigation}>
        <NavLink className={getLinkClassName} to="/">
          Home
        </NavLink>

        <NavLink className={getLinkClassName} to="/movies">
          Movies
        </NavLink>
      </nav>
    </header>
  );
}

export default Navigation;
