import jwt, { SignOptions, Secret } from 'jsonwebtoken';
import { IUser } from '../models/user.model';

/**
 * JWT utility functions for token generation and verification
 */

/**
 * Generate JWT token for a user
 * @param user - User data to include in token payload
 * @returns JWT token string
 */
export const generateToken = (user: Omit<IUser, 'password'>): string => {
  const payload = {
    id: user.id,
    email: user.email,
    name: user.name
  };

  // Cast the secret to the Secret type to satisfy TypeScript
  const secret = (process.env.JWT_SECRET || 'default_jwt_secret_should_be_changed') as Secret;
  
  // Use a more specific type for expiresIn
  const options: SignOptions = {
    expiresIn: process.env.JWT_EXPIRES_IN || '24h' as any
  };

  return jwt.sign(payload, secret, options);
};

/**
 * Verify and decode JWT token
 * @param token - JWT token to verify
 * @returns Decoded token payload or null if invalid
 */
export const verifyToken = (token: string): any => {
  try {
    return jwt.verify(
      token,
      process.env.JWT_SECRET || 'default_jwt_secret_should_be_changed'
    );
  } catch (error) {
    return null;
  }
};

export default {
  generateToken,
  verifyToken
};
