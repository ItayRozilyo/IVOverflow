import styles from "./Input.module.css";

function Input({ label, hint, id, className = "", ...props }) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={styles.field}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <input id={inputId} className={`${styles.input} ${className}`} {...props} />
      {hint && <span className={styles.hint}>{hint}</span>}
    </div>
  );
}

export function Textarea({ label, hint, id, className = "", rows = 4, ...props }) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={styles.field}>
      {label && (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        rows={rows}
        className={`${styles.textarea} ${className}`}
        {...props}
      />
      {hint && <span className={styles.hint}>{hint}</span>}
    </div>
  );
}

export default Input;
