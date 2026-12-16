import styles from "./HeroBackground.module.css";

export default function HeroBackground({ variant = "full" }) {
  return (
    <span
      aria-hidden="true"
      className={styles.background}
      data-variant={variant}
    />
  );
}
