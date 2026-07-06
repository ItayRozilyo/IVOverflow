import { useState } from "react";
import { useParams } from "react-router-dom";
import {
  useGetQuestionAnswerQuery,
  useCreateAnswerMutation,
  useVoteMutation,
} from "../features/api/apiSlice";
import Navbar from "../components/Navbar";
import AskQuestionModal from "../components/AskQuestionModal";
import VoteControls from "../components/ui/VoteControls";
import { TagList } from "../components/ui/Tag";
import MarkdownContent from "../components/ui/MarkdownContent";
import { Textarea } from "../components/ui/Input";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import { QuestionListSkeleton } from "../components/ui/Skeleton";
import { formatRelativeTime } from "../utils/formatDate";
import layout from "../components/PageLayout.module.css";
import styles from "./Question.module.css";

function Question() {
  const { id } = useParams();
  const { data, isLoading, isError, error } = useGetQuestionAnswerQuery(id);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [answerBody, setAnswerBody] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [createAnswer, { isLoading: isSubmitting }] = useCreateAnswerMutation();
  const [vote] = useVoteMutation();

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!answerBody.trim()) {
      setErrorMsg("Answer cannot be empty");
      return;
    }

    try {
      await createAnswer({ questionId: id, body: answerBody }).unwrap();
      setAnswerBody("");
    } catch (err) {
      setErrorMsg(err?.data?.message || "Failed to submit answer");
    }
  };

  const handleVote = async (answerId, value) => {
    try {
      await vote({ answerId, value }).unwrap();
    } catch (err) {
      console.error("Vote failed:", err);
    }
  };

  return (
    <div>
      <Navbar onAskQuestion={() => setIsModalOpen(true)} />

      <AskQuestionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <main className={layout.main}>
        {isLoading && <QuestionListSkeleton count={2} />}

        {isError && (
          <Alert>{error?.data?.message || "Something went wrong"}</Alert>
        )}

        {data && (
          <>
            <article className={styles.question}>
              <h1 className={styles.questionTitle}>{data.question.title}</h1>
              <p className={styles.questionMeta}>
                Asked {formatRelativeTime(data.question.createdAt)} by{" "}
                {data.question.author?.fullName || "Unknown"}
              </p>

              <div className={styles.divider} />

              <MarkdownContent content={data.question.body} className={styles.questionBody} />
              <TagList tags={data.question.tags} />
            </article>

            <h2 className={styles.answersTitle}>Answers</h2>

            {data.answers.length === 0 && (
              <p className={styles.emptyAnswers}>No answers yet.</p>
            )}

            {data.answers.map((answer) => (
              <div key={answer._id} className={styles.answer}>
                <VoteControls
                  score={answer.score}
                  userVote={answer.userVote}
                  onVote={(value) => handleVote(answer._id, value)}
                />
                <div className={styles.answerBody}>
                  <MarkdownContent content={answer.body} className={styles.answerText} />
                  <p className={styles.answerMeta}>
                    answered {formatRelativeTime(answer.createdAt)} by{" "}
                    {answer.author?.fullName || "Unknown"}
                  </p>
                </div>
              </div>
            ))}

            <form className={styles.answerForm} onSubmit={handleSubmitAnswer}>
              <Textarea
                value={answerBody}
                onChange={(e) => setAnswerBody(e.target.value)}
                placeholder="Type answer here"
                hint="Wrap code in triple backticks, e.g. ```js your code ```"
                rows={6}
              />

              {errorMsg && <Alert>{errorMsg}</Alert>}

              <div className={styles.formFooter}>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Answer"}
                </Button>
              </div>
            </form>
          </>
        )}
      </main>
    </div>
  );
}

export default Question;
