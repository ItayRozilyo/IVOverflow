import { useState } from "react";
import { X } from "lucide-react";
import { useCreateQuestionMutation } from "../features/api/apiSlice";
import Input, { Textarea } from "./ui/Input";
import Button from "./ui/Button";
import Alert from "./ui/Alert";
import styles from "./AskQuestionModal.module.css";

function AskQuestionModal({ isOpen, onClose }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [createQuestion, { isLoading }] = useCreateQuestionMutation();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    const tags = tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);

    try {
      await createQuestion({ title, body, tags }).unwrap();
      setTitle("");
      setBody("");
      setTagsInput("");
      onClose();
    } catch (err) {
      setErrorMsg(err?.data?.message || "Failed to create question");
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Ask Question</h2>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <Input
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <Textarea
            label="Question"
            hint="Wrap code snippets in triple backticks, e.g. ```css ... ```"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={6}
            required
          />

          <Input
            label="Tags separated by ,"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="css, html, flexbox"
          />

          {errorMsg && <Alert>{errorMsg}</Alert>}

          <div className={styles.submitWrapper}>
            <Button type="submit" disabled={isLoading || !title.trim() || !body.trim()}>
              {isLoading ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AskQuestionModal;
