# HeroUI Project Backend

This is the backend server for the HeroUI project, built with Express and TypeScript.

## Features

- User authentication (registration and login) with secure password hashing
- JWT-based authentication for protected routes
- Email domain validation for security
  - Restricts disposable and privacy-focused email services (ProtonMail, TempMail, etc.)
  - Only accepts mainstream email providers (Gmail, Yahoo, Outlook, etc.)
- Secure middleware for verifying JWT tokens

## Project Structure

```
server/
│
├── src/                 # Source code
│   ├── controllers/     # Request controllers
│   ├── middleware/      # Express middleware
│   ├── models/          # Data models
│   ├── routes/          # API routes
│   ├── utils/           # Utility functions
│   └── index.ts         # Entry point
│
├── .env                 # Environment variables
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
└── README.md            # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the server directory:
   ```
   cd server
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

The server will be running at http://localhost:5000

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
  - Required fields: email, password, name
  - Email must be from an allowed domain
  - Password is securely hashed using bcrypt

- `POST /api/auth/login` - Authenticate user
  - Required fields: email, password
  - Returns JWT token for authentication

### User Routes (Protected - Require JWT)

- `GET /api/users/profile` - Get user profile information
  - Requires valid JWT token in Authorization header

- `GET /api/users/secure-data` - Access protected data
  - Requires valid JWT token in Authorization header

### Health Check

- `GET /api/health` - Check server status

## Security Features

### Email Validation Security

For security and authenticity, the system restricts the use of disposable or privacy-focused email services. Only verifiable, institutionally-backed or mainstream email providers (e.g., Gmail, Yahoo, Outlook) are allowed during registration.

- **Blocked Email Services**:
  - Privacy-focused: ProtonMail, Tutanota, etc.
  - Disposable/temporary: TempMail, Mailinator, etc.

### Password Security

- All passwords are hashed using bcrypt with appropriate salt rounds
- Plain text passwords are never stored in the database
- Password comparison is done securely against hashed values

### JWT Authentication

- JSON Web Tokens (JWT) are used for stateless authentication
- Tokens are signed with a secret key and have expiration times
- Protected routes require valid JWT tokens in the Authorization header
- Token verification middleware validates all protected API calls

## Notes for Production

- Currently uses in-memory storage; implement a proper database before deployment (MongoDB, PostgreSQL, etc.)
- Enhance JWT implementation with refresh tokens
- Use stronger secret keys and store them securely in environment variables
- Add rate limiting to prevent brute force attacks
- Implement additional security headers (helmet.js)
- Add comprehensive input validation middleware (e.g., using express-validator or Joi)
- Set up proper logging and monitoring
- Consider implementing two-factor authentication for sensitive operations
