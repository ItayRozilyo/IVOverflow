import styles from "./Card.module.css";

function Card({ children, onClick, className = "" }) {
  const classes = [
    styles.card,
    onClick && styles.clickable,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} onClick={onClick} role={onClick ? "button" : undefined} tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter") onClick(e); } : undefined}>
      {children}
    </div>
  );
}

export default Card;
