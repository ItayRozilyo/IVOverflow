import { ChevronUp, ChevronDown } from "lucide-react";
import styles from "./VoteControls.module.css";

function VoteControls({ score, userVote, onVote }) {
  return (
    <div className={styles.vote}>
      <button
        type="button"
        className={`${styles.button} ${userVote === 1 ? styles.upActive : ""}`}
        onClick={() => onVote(1)}
        aria-label="Upvote"
      >
        <ChevronUp size={20} strokeWidth={2.5} />
      </button>
      <span className={styles.score}>{score}</span>
      <button
        type="button"
        className={`${styles.button} ${userVote === -1 ? styles.downActive : ""}`}
        onClick={() => onVote(-1)}
        aria-label="Downvote"
      >
        <ChevronDown size={20} strokeWidth={2.5} />
      </button>
    </div>
  );
}

export default VoteControls;
