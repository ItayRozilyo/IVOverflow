import styles from "./Logo.module.css";

function Logo({ size, onClick }) {
  return (
    <div className={`${styles.logo} ${size ? styles[size] : ""}`} onClick={onClick}>
      <span className={styles.mark}>IV</span>
      <span className={styles.name}>Overflow</span>
    </div>
  );
}

export default Logo;
