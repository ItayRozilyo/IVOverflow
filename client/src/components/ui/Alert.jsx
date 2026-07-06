import styles from "./Alert.module.css";

function Alert({ children, variant = "error" }) {
  return <div className={`${styles.alert} ${styles[variant]}`}>{children}</div>;
}

export default Alert;
