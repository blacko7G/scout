import bcrypt from 'bcrypt';

/**
 * Password utility functions for hashing and verification
 */

// Number of salt rounds for bcrypt (higher is more secure but slower)
const SALT_ROUNDS = 10;

/**
 * Hash a password
 * @param password - Plain text password to hash
 * @returns Hashed password
 */
export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(password, salt);
};

/**
 * Compare a plain text password with a hashed password
 * @param password - Plain text password to check
 * @param hashedPassword - Hashed password to compare against
 * @returns True if password matches, false otherwise
 */
export const comparePassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

export default {
  hashPassword,
  comparePassword
};
