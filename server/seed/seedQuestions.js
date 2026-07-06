require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const Question = require("../models/Question");
const Answer = require("../models/Answer");
const Vote = require("../models/Vote");

const questions = [
  {
    email: "dan@ivtech.com",
    title: "How do I center a div with flexbox?",
    body: "I'm building a login page and trying to center a card both horizontally and vertically. I tried margin: auto but it only works horizontally. What is the correct flexbox approach?",
    tags: ["css", "html", "flexbox"],
  },
  {
    email: "maya@ivtech.com",
    title: "What is the difference between let and const in JavaScript?",
    body: "I keep seeing both used in tutorials. I understand var is outdated, but when should I choose let over const in real projects?",
    tags: ["javascript", "es6"],
  },
  {
    email: "itay@ivtech.com",
    title: "How do I connect React to an Express API?",
    body: "I have a React frontend and an Express backend running on different ports. What is the standard way to fetch data from the API and handle CORS?",
    tags: ["react", "nodejs", "api"],
  },
  {
    email: "dan@ivtech.com",
    title: "Why am I getting a CORS error in the browser?",
    body: "My frontend runs on localhost:5173 and my server on localhost:5000. The request fails with a CORS policy error even though the API works in Postman.",
    tags: ["cors", "express", "api"],
  },
  {
    email: "maya@ivtech.com",
    title: "How do I store a JWT token in the frontend?",
    body: "After login, my server returns a JWT. Should I save it in localStorage, sessionStorage, or Redux? What do junior projects usually do?",
    tags: ["jwt", "react", "authentication"],
  },
  {
    email: "itay@ivtech.com",
    title: "MongoDB find vs findOne — when to use each?",
    body: "I'm writing a Mongoose query to fetch a user by email. Sometimes I use find() and sometimes findOne(). What is the practical difference?",
    tags: ["mongodb", "mongoose", "database"],
  },
  {
    email: "dan@ivtech.com",
    title: "How do I hash passwords before saving to the database?",
    body: "For a school project we need to store user passwords securely. The requirements mention SHA-512. How do I hash a password in Node.js before saving it?",
    tags: ["nodejs", "security", "authentication"],
  },
  {
    email: "maya@ivtech.com",
    title: "Redux Toolkit Query vs plain fetch — which should I use?",
    body: "My project uses Redux Toolkit and RTK Query. Is it worth using RTK Query for all API calls, or is regular fetch inside useEffect enough for a small app?",
    tags: ["redux", "react", "api"],
  },
  {
    email: "itay@ivtech.com",
    title: "How do I pass JWT in API request headers?",
    body: "I have a token stored after login. How should I attach it to every protected request so the backend middleware can verify the user?",
    tags: ["jwt", "express", "api"],
  },
  {
    email: "maya@ivtech.com",
    title: "Git: how do I undo my last commit locally?",
    body: "I just committed changes to the wrong branch by mistake. I have not pushed yet. What is the safest way to undo the last commit without losing my code?",
    tags: ["git", "version-control"],
  },
];

const seedQuestions = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to database for seeding");

    await Vote.deleteMany();
    await Answer.deleteMany();
    await Question.deleteMany();
    console.log("Cleared existing votes, answers, and questions");

    const userMap = {};
    for (const email of ["dan@ivtech.com", "maya@ivtech.com", "itay@ivtech.com"]) {
      const user = await User.findOne({ email });
      if (!user) {
        throw new Error(`User not found: ${email}. Run seedUsers.js first.`);
      }
      userMap[email] = user._id;
    }

    const questionsToInsert = questions.map((q) => ({
      title: q.title,
      body: q.body,
      tags: q.tags,
      author: userMap[q.email],
    }));

    await Question.insertMany(questionsToInsert);
    console.log(`Seeded ${questionsToInsert.length} questions successfully`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from database");
  }
};

seedQuestions();
