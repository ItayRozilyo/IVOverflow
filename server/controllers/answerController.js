const Answer = require("../models/Answer");
const Question = require("../models/Question");

const createAnswer = async (req, res) => {
  try {
    const { questionId, body } = req.body;

    if (!questionId || !body) {
      return res.status(400).json({ message: "Question ID and body are required" });
    }

    const question = await Question.findById(questionId);
    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    const answer = await Answer.create({
      body,
      question: questionId,
      author: req.userId,
    });

    const populatedAnswer = await answer.populate("author", "nickname fullName");

    res.status(201).json(populatedAnswer);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { createAnswer };