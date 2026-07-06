const Question = require("../models/Question");
const Answer = require("../models/Answer");
const Vote = require("../models/Vote");

const createQuestion = async (req, res) => {
  try {
    const { title, body, tags } = req.body;

    if (!title || !body) {
      return res.status(400).json({ message: "Title and body are required" });
    }

    const question = await Question.create({
      title,
      body,
      tags: tags || [],
      author: req.userId,
    });

    res.status(201).json(question);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getQuestions = async (req, res) => {
  try {
    const questions = await Question.find()
      .populate("author", "nickname fullName")
      .sort({ createdAt: -1 });

    const questionsWithStats = await Promise.all(
      questions.map(async (question) => {
        const answers = await Answer.find({ question: question._id }).select("_id");
        const answerIds = answers.map((a) => a._id);

        const votes = await Vote.find({ answer: { $in: answerIds } });
        const voteScore = votes.reduce((sum, v) => sum + v.value, 0);

        return {
          ...question.toObject(),
          votes: voteScore,
          answers: answers.length,
        };
      })
    );

    res.json(questionsWithStats);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getQuestionAnswer = async (req, res) => {
  try {
    const { id } = req.params;

    const question = await Question.findById(id).populate(
      "author",
      "nickname fullName"
    );

    if (!question) {
      return res.status(404).json({ message: "Question not found" });
    }

    const answers = await Answer.find({ question: id }).populate(
      "author",
      "nickname fullName"
    );

    const answersWithScores = await Promise.all(
      answers.map(async (answer) => {
        const votes = await Vote.find({ answer: answer._id });
        const score = votes.reduce((sum, v) => sum + v.value, 0);

        const userVote = votes.find(
          (v) => v.user.toString() === req.userId
        );

        return {
          ...answer.toObject(),
          score,
          userVote: userVote ? userVote.value : 0,
        };
      })
    );

    answersWithScores.sort((a, b) => b.score - a.score);

    res.json({ question, answers: answersWithScores });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { createQuestion, getQuestionAnswer, getQuestions };