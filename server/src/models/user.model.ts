/**
 * User model (placeholder)
 * In a real application, this would be a database schema/model
 */
import { hashPassword } from '../utils/password.utils';

export interface IUser {
  id?: string;
  email: string;
  password: string;
  name: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// In a real application, this would be a database connection
// This is just for demonstration purposes
export class UserModel {
  private static users: IUser[] = [];
  
  /**
   * Create a new user
   * @param userData - User data
   * @returns Created user (without password)
   */
  static async create(userData: IUser): Promise<Omit<IUser, 'password'>> {
    const hashedPassword = await hashPassword(userData.password);
    
    const newUser: IUser = {
      id: Math.random().toString(36).substring(2, 15),
      ...userData,
      password: hashedPassword, // Store hashed password
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.users.push(newUser);
    
    // Return user without password
    const { password, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }
  
  /**
   * Find user by email
   * @param email - User email
   * @returns User if found, null otherwise
   */
  static async findByEmail(email: string): Promise<IUser | null> {
    const user = this.users.find(user => user.email === email);
    return user || null;
  }
  
  /**
   * Find user by ID
   * @param id - User ID
   * @returns User if found, null otherwise
   */
  static async findById(id: string): Promise<Omit<IUser, 'password'> | null> {
    const user = this.users.find(user => user.id === id);
    
    if (!user) {
      return null;
    }
    
    // Return user without password
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  
  /**
   * Get full user details by ID (including password)
   * This should only be used for authentication purposes
   * @param id - User ID
   * @returns Complete user object if found, null otherwise
   */
  static async getFullUserById(id: string): Promise<IUser | null> {
    const user = this.users.find(user => user.id === id);
    return user || null;
  }
  
  /**
   * Get full user details by email (including password)
   * This should only be used for authentication purposes
   * @param email - User email
   * @returns Complete user object if found, null otherwise
   */
  static async getFullUserByEmail(email: string): Promise<IUser | null> {
    const user = this.users.find(user => user.email === email);
    return user || null;
  }
}

export default UserModel;
