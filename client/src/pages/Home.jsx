import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { MessageCircleQuestion } from "lucide-react";
import { useGetQuestionsQuery } from "../features/api/apiSlice";
import Navbar from "../components/Navbar";
import AskQuestionModal from "../components/AskQuestionModal";
import { TagList } from "../components/ui/Tag";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import EmptyState from "../components/ui/EmptyState";
import { QuestionListSkeleton } from "../components/ui/Skeleton";
import { formatRelativeTime } from "../utils/formatDate";
import layout from "../components/PageLayout.module.css";
import styles from "./Home.module.css";

function Home() {
  const { data: questions, isLoading, isError, error } = useGetQuestionsQuery();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const filteredQuestions = useMemo(() => {
    if (!questions) return [];
    const query = search.trim().toLowerCase();
    if (!query) return questions;

    return questions.filter(
      (q) =>
        q.title.toLowerCase().includes(query) ||
        q.body.toLowerCase().includes(query) ||
        q.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }, [questions, search]);

  return (
    <div>
      <Navbar
        onAskQuestion={() => setIsModalOpen(true)}
        searchValue={search}
        onSearchChange={setSearch}
      />

      <AskQuestionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <main className={layout.main}>
        {isLoading && (
          <div className={styles.list}>
            <QuestionListSkeleton />
          </div>
        )}

        {isError && (
          <Alert>
            Error loading questions: {error?.data?.message || "Something went wrong"}
          </Alert>
        )}

        {questions && questions.length === 0 && (
          <EmptyState
            icon={<MessageCircleQuestion size={28} />}
            title="No questions yet"
            description="Be the first to ask the community."
            action={
              <Button onClick={() => setIsModalOpen(true)}>Ask question</Button>
            }
          />
        )}

        {questions && questions.length > 0 && filteredQuestions.length === 0 && (
          <EmptyState
            icon={<MessageCircleQuestion size={28} />}
            title="No matching questions"
            description={`Nothing found for "${search}".`}
          />
        )}

        <div className={styles.list}>
          {filteredQuestions.map((question) => (
            <div
              key={question._id}
              className={styles.questionRow}
              onClick={() => navigate(`/question/${question._id}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") navigate(`/question/${question._id}`);
              }}
            >
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <span className={styles.statValue}>{question.votes ?? 0}</span>
                  <span className={styles.statLabel}>votes</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statValue}>{question.answers ?? 0}</span>
                  <span className={styles.statLabel}>answers</span>
                </div>
              </div>

              <div className={styles.content}>
                <h3 className={styles.cardTitle}>{question.title}</h3>
                <p className={styles.cardBody}>{question.body}</p>
                <TagList tags={question.tags} />
                <div className={styles.cardFooter}>
                  <span className={styles.meta}>
                    asked {formatRelativeTime(question.createdAt)} by{" "}
                    {question.author?.fullName || "Unknown"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Home;
