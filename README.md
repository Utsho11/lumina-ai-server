# Lumina AI Server

Lumina AI Server is the backend service for the Lumina AI learning platform. It provides REST APIs for authentication, AI-powered quiz generation, AI summary generation, course management, notes management, and user-based dashboard functionality.

The server is designed with scalability, clean architecture, and modern backend technologies to support AI-driven educational applications.

---

# 🔗 Links

- Frontend Repository: [Lumina AI Client](https://github.com/Utsho11/lumina-ai-client)
- Live Client: [Lumina AI](https://lumina-ai-client.vercel.app)

---

# 🚀 Project Overview

Lumina AI Server handles:

- AI summary generation
- AI quiz generation
- Course management APIs
- User note management
- Authentication & authorization
- Role-based access control
- Secure API communication
- Database operations

The backend follows a modular and scalable architecture suitable for production-level applications.

---

# 🛠 Tech Stack

## Backend

- Node.js
- Express.js
- TypeScript

## Database

- MongoDB
- Mongoose

## Authentication

- Clerk Authentication

## AI Integration

- Google Gemini API

## Validation & Utilities

- Zod
- CORS
- dotenv
- cookie-parser

## Deployment

- Vercel / Render

---

# 🤖 AI Features Explanation

## 1. AI Summary API

Generates intelligent study summaries from educational content.

### Features

- Clean formatted summaries
- Fast AI response generation
- Optimized for learning materials
- Easy frontend integration

---

## 2. AI Quiz Generation API

Automatically creates quizzes using AI.

### Features

- Multiple-choice question generation
- AI-generated answers
- Educational content analysis
- Dynamic quiz creation

---

# 🧱 Backend Architecture

The backend follows a modular architecture:

```bash
src/
│
├── app/
│   ├── modules/
│   ├── middlewares/
│   ├── routes/
│   ├── interfaces/
│   ├── helpers/
│   └── errors/
│
├── config/
├── server.ts
└── app.ts
```

---

# 🔐 Authentication & Authorization

Authentication is handled using Clerk.

Features include:

- JWT token verification
- Protected routes
- Role-based access control
- User session validation

---

# 📦 Setup Instructions

## 1. Clone the Repository

```bash
git clone https://github.com/Utsho11/lumina-ai-server.git
```

---

## 2. Navigate to the Project

```bash
cd lumina-ai-server
```

---

## 3. Install Dependencies

Using npm:

```bash
npm install
```

Or using pnpm:

```bash
pnpm install
```

---

# 🔐 Environment Variables

Create a `.env` file in the root directory and add the following:

```env
PORT=5000

DATABASE_URL=your_mongodb_connection_string

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

CLERK_SECRET_KEY=your_clerk_secret_key

GEMINI_API_KEY=your_gemini_api_key

CLIENT_URL=http://localhost:3000
```

---

# ▶️ Run the Development Server

```bash
npm run dev
```

Or:

```bash
pnpm dev
```

---

# 🏗 Build for Production

```bash
npm run build
```

---

# 🚀 Start Production Server

```bash
npm start
```

---

# 📡 API Features

## Authentication APIs

- User verification
- Clerk integration
- Protected endpoints

## Course APIs

- Create course
- Update course
- Delete course
- Get all courses

## AI APIs

- Generate summaries
- Generate quizzes

## Notes APIs

- Save notes
- Get user notes
- Delete notes

---

# 🔒 Security Features

- Environment variable protection
- CORS configuration
- Request validation
- Protected routes
- Secure authentication handling

---

# 📱 Scalability

The backend is designed to support:

- Large user bases
- AI request handling
- Modular feature expansion
- Future microservice integration

---

# 🚀 Deployment

The backend can be deployed on:

- Vercel
- Render
- Railway
- VPS servers

Recommended platform: **Render**

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

Developed by Utsho Roy
