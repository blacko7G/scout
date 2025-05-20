import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// Import the database connection
import connectDB from './config/db';
// Import the routers
import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Try to connect to MongoDB, but don't stop the server if it fails
// This way we can still test the frontend-backend integration without MongoDB
try {
  connectDB().then(() => {
    console.log('MongoDB connection established');
  }).catch(err => {
    console.error('MongoDB connection error:', err);
    console.log('Server will continue running with in-memory storage as fallback');
  });
} catch (error) {
  console.error('Error during MongoDB connection setup:', error);
  console.log('Server will continue running with in-memory storage as fallback');
}

// CORS configuration
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173', // React frontend URL
  credentials: true, // Allow cookies
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));

// Disable caching to prevent 304 responses
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
