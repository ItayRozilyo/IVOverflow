# IVOverflow

A full-stack developer questions platform, inspired by Stack Overflow.

## Tech Stack

- **Frontend:** React, Redux Toolkit, RTK Query, React Router
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB

## Features

- JWT authentication (1-hour expiration)
- Browse and search questions
- Ask questions with tags
- Post answers and vote (up/down)
- Code snippets with syntax highlighting
- Protected API routes with Bearer token

## Screenshots

### Login
![Login page](screenshots/Login.png)

### Home
![Questions list](screenshots/Home.png)

### Ask Question
![Ask question modal](screenshots/AskQuestion.png)

### Question & Answers
![Question page with answers and code snippets](screenshots/Answers.png)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ItayRozilyo/IVOverflow.git
cd IVOverflow
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file (copy from `.env.example`):

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_jwt_secret_key
```

Seed the database:

```bash
npm run seed:users
npm run seed:questions
```

Start the server:

```bash
npm start
```

Server runs at `http://localhost:5000`

### 3. Frontend setup

```bash
cd client
npm install
npm run dev
```

App runs at `http://localhost:5173`

## Demo Accounts

| Email | Password |
|-------|----------|
| dan@ivtech.com | password123 |
| maya@ivtech.com | mypassword |
| itay@ivtech.com | letmein |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/login` | Login, returns JWT |
| GET | `/api/userInfo` | Get logged-in user info |
| GET | `/api/getQuestions` | List all questions |
| POST | `/api/createQuestion` | Create a question |
| GET | `/api/getQuestionAnswer/:id` | Get question + answers |
| POST | `/api/answer` | Post an answer |
| POST | `/api/vote` | Vote on an answer |
| GET | `/api/getVotes/:answerId` | Get votes for an answer |
