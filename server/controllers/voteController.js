const Vote = require("../models/Vote");
const Answer = require("../models/Answer");

const vote = async (req, res) => {
  try {
    const { answerId, value } = req.body;

    if (!answerId || (value !== 1 && value !== -1)) {
      return res
        .status(400)
        .json({ message: "answerId and value (1 or -1) are required" });
    }

    const answer = await Answer.findById(answerId);
    if (!answer) {
      return res.status(404).json({ message: "Answer not found" });
    }

    const existingVote = await Vote.findOne({
      user: req.userId,
      answer: answerId,
    });

    if (!existingVote) {
      await Vote.create({ user: req.userId, answer: answerId, value });
    } else if (existingVote.value === value) {
      await Vote.deleteOne({ _id: existingVote._id });
    } else {
      existingVote.value = value;
      await existingVote.save();
    }

    const votes = await Vote.find({ answer: answerId });
    const score = votes.reduce((sum, v) => sum + v.value, 0);

    res.json({ answerId, score });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getVotes = async (req, res) => {
  try {
    const { answerId } = req.params;

    const votes = await Vote.find({ answer: answerId });
    const score = votes.reduce((sum, v) => sum + v.value, 0);

    const userVote = votes.find(
      (v) => v.user.toString() === req.userId
    );

    res.json({
      answerId,
      score,
      userVote: userVote ? userVote.value : 0,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { vote, getVotes };