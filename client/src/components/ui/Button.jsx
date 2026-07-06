import styles from "./Button.module.css";

function Button({
  children,
  variant = "primary",
  size,
  fullWidth = false,
  className = "",
  type = "button",
  ...props
}) {
  const classes = [
    styles.button,
    styles[variant],
    size && styles[size],
    fullWidth && styles.fullWidth,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
