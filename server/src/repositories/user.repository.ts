import UserModel, { IUserDocument } from '../models/user.model.mongoose';
import { comparePassword } from '../utils/password.utils';

/**
 * User repository for handling database operations
 */
export class UserRepository {
  /**
   * Create a new user
   * @param userData - User data (email, password, name)
   * @returns Created user document without password
   */
  static async create(userData: { email: string; password: string; name: string }): Promise<any> {
    try {
      // Create user in database
      const user = await UserModel.create(userData);
      
      // Convert to plain object and remove password
      const userObject = user.toObject();
      
      // Use destructuring instead of delete operator to avoid TypeScript error
      const { password, ...userWithoutPassword } = userObject;
      
      return userWithoutPassword;
    } catch (error) {
      // Handle duplicate email error
      if ((error as any).code === 11000) {
        throw new Error('User with this email already exists');
      }
      throw error;
    }
  }
  
  /**
   * Find user by email
   * @param email - User email
   * @returns User document if found, null otherwise
   */
  static async findByEmail(email: string): Promise<any | null> {
    const user = await UserModel.findOne({ email }).select('-password');
    return user;
  }
  
  /**
   * Find user by ID
   * @param id - User ID
   * @returns User document if found, null otherwise
   */
  static async findById(id: string): Promise<any | null> {
    const user = await UserModel.findById(id).select('-password');
    return user;
  }
  
  /**
   * Get full user details by email (including password)
   * This should only be used for authentication purposes
   * @param email - User email
   * @returns Complete user document if found, null otherwise
   */
  static async getFullUserByEmail(email: string): Promise<IUserDocument | null> {
    const user = await UserModel.findOne({ email });
    return user;
  }
  
  /**
   * Authenticate user with email and password
   * @param email - User email
   * @param password - User password (plaintext)
   * @returns User document without password if authenticated, null otherwise
   */
  static async authenticate(email: string, password: string): Promise<any | null> {
    // Find user with password
    const user = await UserModel.findOne({ email });
    
    // Check if user exists
    if (!user) return null;
    
    // Compare password
    const isMatch = await comparePassword(password, user.password);
    
    // Return user without password if authenticated
    if (isMatch) {
      const userObject = user.toObject();
      // Use destructuring instead of delete operator to avoid TypeScript error
      const { password, ...userWithoutPassword } = userObject;
      return userWithoutPassword;
    }
    
    return null;
  }
}

export default UserRepository;
