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
    body: `I'm building a login page and trying to center a card both horizontally and vertically. I tried this but it only works horizontally:

\`\`\`css
.card {
  margin: auto;
}
\`\`\`

What is the correct flexbox approach?`,
    tags: ["css", "html", "flexbox"],
  },
  {
    email: "maya@ivtech.com",
    title: "What is the difference between let and const in JavaScript?",
    body: `I keep seeing both used in tutorials. For example:

\`\`\`js
let count = 0;
count = 1;

const name = "Maya";
// name = "Dan"; // error
\`\`\`

When should I choose \`let\` over \`const\` in real projects?`,
    tags: ["javascript", "es6"],
  },
  {
    email: "itay@ivtech.com",
    title: "How do I connect React to an Express API?",
    body: `I have a React frontend and an Express backend running on different ports. I tried:

\`\`\`js
fetch("http://localhost:5000/api/getQuestions")
  .then((res) => res.json())
  .then(console.log);
\`\`\`

What is the standard way to fetch data and handle CORS?`,
    tags: ["react", "nodejs", "api"],
  },
  {
    email: "dan@ivtech.com",
    title: "Why am I getting a CORS error in the browser?",
    body: `My frontend runs on localhost:5173 and my server on localhost:5000. I added:

\`\`\`js
app.use(cors());
\`\`\`

But the browser still shows a CORS policy error. What am I missing?`,
    tags: ["cors", "express", "api"],
  },
  {
    email: "maya@ivtech.com",
    title: "How do I store a JWT token in the frontend?",
    body: `After login, my server returns a JWT. I save it like this:

\`\`\`js
localStorage.setItem("token", result.token);
\`\`\`

Should I use localStorage, sessionStorage, or Redux? What do junior projects usually do?`,
    tags: ["jwt", "react", "authentication"],
  },
  {
    email: "itay@ivtech.com",
    title: "MongoDB find vs findOne — when to use each?",
    body: `I'm writing a Mongoose query to fetch a user by email:

\`\`\`js
const user = await User.findOne({ email });
const users = await User.find({ email });
\`\`\`

What is the practical difference between them?`,
    tags: ["mongodb", "mongoose", "database"],
  },
  {
    email: "dan@ivtech.com",
    title: "How do I hash passwords before saving to the database?",
    body: `For a school project we need to store user passwords securely. The requirements mention SHA-512. I wrote:

\`\`\`js
const crypto = require("crypto");

function hashPassword(password) {
  return crypto.createHash("sha512").update(password).digest("hex");
}
\`\`\`

Is this the right approach in Node.js?`,
    tags: ["nodejs", "security", "authentication"],
  },
  {
    email: "maya@ivtech.com",
    title: "Redux Toolkit Query vs plain fetch — which should I use?",
    body: `My project uses Redux Toolkit and RTK Query. I currently have:

\`\`\`js
useEffect(() => {
  fetch("/api/getQuestions")
    .then((res) => res.json())
    .then(setQuestions);
}, []);
\`\`\`

Is RTK Query worth it for all API calls in a small app?`,
    tags: ["redux", "react", "api"],
  },
  {
    email: "itay@ivtech.com",
    title: "How do I pass JWT in API request headers?",
    body: `I have a token stored after login. I tried sending it manually:

\`\`\`js
headers: {
  Authorization: \`Bearer \${token}\`,
}
\`\`\`

How should I attach it to every protected request?`,
    tags: ["jwt", "express", "api"],
  },
  {
    email: "maya@ivtech.com",
    title: "Git: how do I undo my last commit locally?",
    body: `I just committed changes to the wrong branch by mistake. I have not pushed yet.

\`\`\`bash
git reset --soft HEAD~1
\`\`\`

Is this the safest way to undo the last commit without losing my code?`,
    tags: ["git", "version-control"],
  },
];

const sampleAnswers = [
  {
    questionIndex: 0,
    email: "maya@ivtech.com",
    body: `Use flexbox on the parent container:

\`\`\`css
.parent {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
\`\`\`

This centers the card both horizontally and vertically.`,
  },
  {
    questionIndex: 2,
    email: "dan@ivtech.com",
    body: `Enable CORS on the server and send the JWT from the client:

\`\`\`js
// server
app.use(cors());

// client (RTK Query)
prepareHeaders: (headers, { getState }) => {
  const token = getState().auth.token;
  if (token) headers.set("authorization", \`Bearer \${token}\`);
  return headers;
}
\`\`\``,
  },
  {
    questionIndex: 6,
    email: "itay@ivtech.com",
    body: `Yes, that matches the project requirement. Example usage:

\`\`\`js
const hashedInput = hashPassword(password);
if (hashedInput !== user.password) {
  return res.status(401).json({ message: "Invalid credentials" });
}
\`\`\`

Never store the plain password in MongoDB.`,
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

    const insertedQuestions = await Question.insertMany(
      questions.map((q) => ({
        title: q.title,
        body: q.body,
        tags: q.tags,
        author: userMap[q.email],
      }))
    );

    const answersToInsert = sampleAnswers.map((a) => ({
      body: a.body,
      question: insertedQuestions[a.questionIndex]._id,
      author: userMap[a.email],
    }));

    await Answer.insertMany(answersToInsert);

    console.log(`Seeded ${insertedQuestions.length} questions successfully`);
    console.log(`Seeded ${answersToInsert.length} answers with code snippets`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from database");
  }
};

seedQuestions();
