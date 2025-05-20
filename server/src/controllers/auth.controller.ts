import { Request, Response } from 'express';
import { isAllowedEmail, getInvalidEmailMessage } from '../utils/emailValidator';
import UserRepository from '../repositories/user.repository';
import InMemoryUserRepository from '../repositories/in-memory-user.repository';
import { generateToken } from '../utils/jwt.utils';
import mongoose from 'mongoose';

// Use in-memory repository as fallback if MongoDB is not connected
const getRepository = () => {
  return mongoose.connection.readyState === 1 ? UserRepository : InMemoryUserRepository;
};

/**
 * Register a new user
 * @param req - Express request
 * @param res - Express response
 */
export const register = async (req: Request, res: Response) => {
  try {
    console.log('Registration request received:', req.body);
    const { email, password, name } = req.body;

    // Basic validation
    if (!email || !password || !name) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required (email, password, name)' 
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid email format' 
      });
    }

    // Check if email domain is allowed
    if (!isAllowedEmail(email)) {
      return res.status(400).json({ 
        success: false, 
        message: getInvalidEmailMessage() 
      });
    }

    // Check if user already exists
    try {
      const existingUser = await getRepository().findByEmail(email);
      if (existingUser) {
        return res.status(400).json({ 
          success: false, 
          message: 'User with this email already exists' 
        });
      }

      // Create new user
      // The password will be automatically hashed in the mongoose model pre-save hook
      const user = await getRepository().create({ email, password, name });

      // Generate JWT token
      const token = generateToken(user);

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        user,
        token
      });
    } catch (error) {
      console.error('User creation error:', error);
      return res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : 'Error creating user'
      });
    }
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error during registration' 
    });
  }
};

/**
 * Login user
 * @param req - Express request
 * @param res - Express response
 */
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Email and password are required' 
      });
    }

    // Authenticate user with email and password
    const user = await getRepository().authenticate(email, password);
    
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    
    // Generate JWT token
    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      user,
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error during login' 
    });
  }
};

export default {
  register,
  login
};
