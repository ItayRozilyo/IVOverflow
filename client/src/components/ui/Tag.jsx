import styles from "./Tag.module.css";

function Tag({ children }) {
  return <span className={styles.tag}>{children}</span>;
}

export function TagList({ tags }) {
  if (!tags?.length) return null;

  return (
    <div className={styles.list}>
      {tags.map((tag) => (
        <Tag key={tag}>{tag}</Tag>
      ))}
    </div>
  );
}

export default Tag;
