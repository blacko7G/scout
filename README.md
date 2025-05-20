# HeroUI Project - Full Stack Application

A secure, full-stack application built with React, TypeScript, Express, and MongoDB. This application implements secure authentication with email validation that restricts disposable email services.

## Features

- **React Frontend**: Built with React, TypeScript, and Vite
- **Express Backend**: Secure Node.js/Express backend with TypeScript
- **MongoDB Integration**: Database storage for users
- **Authentication System**:
  - JWT-based authentication
  - Password hashing with bcrypt
  - Email domain validation (blocks disposable and privacy-focused email services)
- **Protected Routes**: Secure routes requiring authentication

## Project Structure

```
project/
├── src/                      # Frontend source code
│   ├── components/           # React components
│   ├── context/              # Context providers (AuthContext)
│   ├── pages/                # Page components
│   ├── services/             # Service modules for API communication
│   └── App.tsx               # Main application component
├── server/                   # Backend source code
│   ├── src/
│   │   ├── config/           # Configuration files
│   │   ├── controllers/      # Request controllers
│   │   ├── middleware/       # Express middleware
│   │   ├── models/           # MongoDB models
│   │   ├── repositories/     # Data access layer
│   │   ├── routes/           # API routes
│   │   ├── utils/            # Utility functions
│   │   └── index.ts          # Entry point
│   ├── .env                  # Environment variables
│   └── package.json          # Dependencies
└── package.json              # Frontend dependencies
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)

### Installation

1. Clone the repository

2. Install dependencies for both frontend and backend:
   ```
   npm run install:all
   ```

3. Configure environment variables:
   - Frontend: `.env` file in the root directory
   - Backend: `.env` file in the server directory

4. Start development servers (frontend and backend):
   ```
   npm run dev:all
   ```

## Environment Variables

### Frontend (.env)

```
VITE_API_URL=http://localhost:5000/api
```

### Backend (server/.env)

```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/heroui
JWT_SECRET=your_jwt_secret_should_be_complex_and_secure
JWT_EXPIRES_IN=24h
CLIENT_URL=http://localhost:5173
```

## Email Security

For security and authenticity, the system restricts the use of disposable or privacy-focused email services (such as ProtonMail, TempMail, and similar). Only verifiable, institutionally-backed or mainstream email providers (e.g., Gmail, Yahoo, Outlook) are allowed during registration.

## Additional References

* [React Documentation](https://react.dev/)
* [Vite Documentation](https://vitejs.dev/guide/)
* [Tailwind Documentation](https://tailwindcss.com/docs/installation)
* [Express Documentation](https://expressjs.com/)
* [MongoDB Documentation](https://docs.mongodb.com/)

