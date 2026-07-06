import styles from "./Skeleton.module.css";

function QuestionCardSkeleton() {
  return (
    <div className={styles.card}>
      <div className={`${styles.skeleton} ${styles.title}`} />
      <div className={`${styles.skeleton} ${styles.body}`} />
      <div className={`${styles.skeleton} ${styles.bodyShort}`} />
      <div className={`${styles.skeleton} ${styles.meta}`} />
    </div>
  );
}

export function QuestionListSkeleton({ count = 4 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <QuestionCardSkeleton key={i} />
      ))}
    </>
  );
}

export default QuestionCardSkeleton;
