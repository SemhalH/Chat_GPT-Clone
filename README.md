# 💬 ChatGPT Clone – AI-Powered Programming Assistant

<div align="center">

![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=24&pause=1000&color=36BCF7&center=true&vCenter=true&width=650&lines=AI-Powered+Programming+Assistant;Ask+Questions.+Learn.+Build.;Powered+by+Google+Gemini+AI)

**An intelligent conversational assistant for programming, software engineering, and computer science.**

[🚀 Live Demo](YOUR_FRONTEND_URL) · [📂 GitHub Repository](https://github.com/SemhalH/Chat_GPT-Clone)

</div>

---

## 🚀 Live Demo

<p align="center">
  <a href="YOUR_FRONTEND_URL">
    <strong>🌐 Try the Live Application</strong>
  </a>
</p>

Experience the application live and explore AI-powered conversations, technical questions, and intelligent responses.

**Live Application:** [Open ChatGPT Clone](YOUR_FRONTEND_URL)

> Replace `YOUR_FRONTEND_URL` with your deployed frontend URL.

### Application Preview

<!-- Replace the placeholder below with a screenshot or an animated GIF of your application. -->

<p align="center">
  <img src="screenshots/chat-demo.gif" alt="ChatGPT Clone Demo" width="850"/>
</p>

---

## ✨ Project Overview

The ChatGPT Clone is a full-stack AI-powered conversational application designed to help users explore programming, software engineering, computer science, and information technology topics.

Built with **React.js, Node.js, Express.js, Supabase PostgreSQL, and Google Gemini AI**, the application provides an interactive ChatGPT-inspired experience with persistent conversation history and context-aware AI-generated responses.

The project demonstrates practical experience in frontend development, REST API design, database integration, third-party AI services, and full-stack application deployment.

## 🌟 Key Features

### 🤖 AI-Powered Conversations
- Generate intelligent responses using Google Gemini AI.
- Focus on programming, software engineering, computer science, and IT.
- Maintain conversational context using recent message history.
- Track AI response token usage.

### 💬 Interactive Chat Interface
- Modern ChatGPT-inspired interface.
- Separate user and assistant message displays.
- Smooth message presentation and automatic scrolling.
- Loading indicators while generating responses.
- Optimistic message rendering for a smoother experience.

### 🗂️ Conversation History
- Persist user questions and AI-generated responses.
- Retrieve recent conversations from the database.
- Maintain conversational context across requests.

### ⚙️ Backend and API
- RESTful API architecture using Express.js.
- Organized routes, controllers, and service layers.
- Centralized error-handling middleware.
- Environment-based configuration.

### 🛢️ Database Integration
- PostgreSQL database hosted on Supabase.
- Persistent conversation storage.
- Automatic ID generation and timestamps.
- Token usage tracking.

---

## 🛠️ Technology Stack

<div align="center">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-671DDF?style=for-the-badge&logo=axios&logoColor=white)

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)

![Google Gemini](https://img.shields.io/badge/Google%20Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
![Render](https://img.shields.io/badge/Render-000000?style=for-the-badge&logo=render&logoColor=white)

</div>

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| HTTP Client | Axios |
| Backend | Node.js, Express.js |
| Database | PostgreSQL, Supabase |
| AI Integration | Google Gemini API, Google GenAI SDK |
| Database Driver | node-postgres (`pg`) |
| Middleware | CORS, dotenv |
| Deployment | Render, Supabase |

---

## 🏗️ Application Architecture

The application follows a client-server architecture with a layered backend structure.

```text
                  USER
                    |
                    v
             REACT FRONTEND
                    |
                    | Axios HTTP Requests
                    v
             EXPRESS BACKEND
                    |
                API ROUTES
                    |
                    v
                CONTROLLER
                    |
                    v
                 SERVICE
                    |
             +------+------+
             |             |
             v             v
          GEMINI AI   SUPABASE DB
                     (PostgreSQL)
             |             |
             +------+------+
                    |
                    v
               API RESPONSE
                    |
                    v
              REACT FRONTEND
                    |
                    v
              DISPLAY RESPONSE
```

## 📁 Project Structure

```text
Chat_GPT-Clone/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar/
│   │   │   ├── ChatHeader/
│   │   │   ├── ChatInput/
│   │   │   ├── ChatMessage/
│   │   │   └── MessageList/
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── db/
│   │   ├── db.config.js
│   │   └── schema.sql
│   │
│   ├── src/
│   │   ├── api/
│   │   │   ├── chats/
│   │   │   │   ├── chat.routes.js
│   │   │   │   ├── controller/
│   │   │   │   │   └── chat.controller.js
│   │   │   │   └── services/
│   │   │   │       └── chat.service.js
│   │   │   └── main.routes.js
│   │   │
│   │   └── middleware/
│   │       └── error_handler.js
│   │
│   ├── .env.example
│   ├── index.js
│   └── package.json
│
└── README.md
```

*This tree highlights the main application files. Update it as the repository evolves.*

---

## ⚡ Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git
- Supabase account
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/SemhalH/Chat_GPT-Clone.git
cd Chat_GPT-Clone
```

### 2. Backend Setup

```bash
cd backend
npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the `backend` directory:

```env
PORT=3888

# Supabase PostgreSQL
DATABASE_URL=your_supabase_postgresql_connection_string

# Google Gemini
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash
```

### 4. Configure the Database

1. Create a project in Supabase.
2. Open the Supabase SQL Editor.
3. Execute the SQL statements in `backend/db/schema.sql`.
4. Copy your PostgreSQL connection string.
5. Add it to `DATABASE_URL` in your backend `.env` file.

### 5. Start the Backend

```bash
npm start
```

Backend URL:

```text
http://localhost:3888
```

### 6. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:3888/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 🔌 API Documentation

**Base URL:**

```text
http://localhost:3888/api
```

### Retrieve Recent Conversations

| Method | Endpoint |
|---|---|
| GET | `/chat/conversations` |

```http
GET /api/chat/conversations
```

### Create a Conversation

| Method | Endpoint |
|---|---|
| POST | `/chat/conversations` |

Request body:

```json
{
  "question": "What is JavaScript?"
}
```

The endpoint sends the question to Gemini, stores the user and assistant messages, and returns the generated response.

---

## 🔄 How It Works

1. The user submits a question through the React interface.
2. Axios sends an HTTP request to the Express backend.
3. The chat controller receives the request.
4. The conversation service retrieves recent messages from Supabase PostgreSQL.
5. The service sends the question and conversation context to Gemini.
6. Gemini generates an AI response.
7. The backend stores both messages in PostgreSQL.
8. The API returns the saved messages.
9. React updates the interface and displays the response.

---

## ☁️ Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel or Netlify |
| Backend | Render |
| Database | Supabase PostgreSQL |
| AI Provider | Google Gemini |

### Production Environment Variables

**Backend:**

```env
DATABASE_URL=your_supabase_connection_string
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash
```

**Frontend:**

```env
VITE_API_URL=https://your-render-backend-url.onrender.com/api
```

---

## 🔐 Security Practices

- Store credentials in environment variables.
- Never expose Gemini API keys in frontend code.
- Keep `.env` files out of version control.
- Use parameterized SQL queries.
- Configure CORS for trusted frontend origins.
- Validate incoming API requests.
- Use centralized error handling.

---

## 🔮 Future Improvements

- User authentication and authorization.
- Individual chat sessions.
- Creating, renaming, and deleting conversations.
- Editing and regenerating messages.
- Streaming AI responses.
- Markdown rendering and code syntax highlighting.
- Copying generated code snippets.
- Dark and light themes.
- Mobile responsiveness.
- Conversation search.
- Exporting conversations.

---

## 👩‍💻 Author

**Semhal H**

[![GitHub](https://img.shields.io/badge/GitHub-SemhalH-181717?style=for-the-badge&logo=github)](https://github.com/SemhalH)

---

<div align="center">

### ⭐ If you find this project interesting, consider giving it a star!

**Built with ❤️ using React, Node.js, Express, Supabase, and Google Gemini AI.**

</div>