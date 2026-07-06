require("dotenv").config();
const mongoose = require("mongoose");
const crypto = require("crypto");
const User = require("../models/User");

function hashPassword(password) {
  return crypto.createHash("sha512").update(password).digest("hex");
}

const users = [
  {
    nickname: "coder_dan",
    fullName: "Dan Cohen",
    email: "dan@ivtech.com",
    password: "password123",
  },
  {
    nickname: "dev_maya",
    fullName: "Maya Levi",
    email: "maya@ivtech.com",
    password: "mypassword",
  },
  {
    nickname: "itay_dev",
    fullName: "Itay Rosenberg",
    email: "itay@ivtech.com",
    password: "letmein",
  },
];

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to database for seeding");

    await User.deleteMany();
    console.log("Cleared existing users");

    const usersToInsert = users.map((user) => ({
      ...user,
      password: hashPassword(user.password),
    }));

    await User.insertMany(usersToInsert);
    console.log(`Seeded ${usersToInsert.length} users successfully`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from database");
  }
};

seedUsers();