import { IUser } from '../types/user.type';
import { hashPassword, comparePassword } from '../utils/password.utils';

/**
 * In-memory user repository (fallback when MongoDB is not available)
 */
class InMemoryUserRepository {
  private static users: Map<string, IUser> = new Map();
  private static idCounter = 1;

  /**
   * Create a new user
   * @param userData - User data (email, password, name)
   * @returns Created user document without password
   */
  static async create(userData: { email: string; password: string; name: string }): Promise<any> {
    try {
      // Check if user with this email already exists
      const existingUser = this.findByEmailSync(userData.email);
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Hash password
      const hashedPassword = await hashPassword(userData.password);
      
      // Generate ID
      const id = String(this.idCounter++);
      
      // Create user
      const user: IUser = {
        _id: id,
        email: userData.email,
        password: hashedPassword,
        name: userData.name,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      // Save user
      this.users.set(id, user);
      
      // Return user without password
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }
  
  /**
   * Find user by email (synchronous helper method)
   */
  private static findByEmailSync(email: string): IUser | null {
    for (const user of this.users.values()) {
      if (user.email === email) {
        return user;
      }
    }
    return null;
  }

  /**
   * Find user by email
   * @param email - User email
   * @returns User document if found, null otherwise
   */
  static async findByEmail(email: string): Promise<any | null> {
    const user = this.findByEmailSync(email);
    if (!user) return null;
    
    // Return user without password
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Find user by ID
   * @param id - User ID
   * @returns User document if found, null otherwise
   */
  static async findById(id: string): Promise<any | null> {
    const user = this.users.get(id);
    if (!user) return null;
    
    // Return user without password
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Get full user details by email (including password)
   * This should only be used for authentication purposes
   * @param email - User email
   * @returns Complete user document if found, null otherwise
   */
  static async getFullUserByEmail(email: string): Promise<IUser | null> {
    return this.findByEmailSync(email);
  }

  /**
   * Authenticate user with email and password
   * @param email - User email
   * @param password - User password (plaintext)
   * @returns User document without password if authenticated, null otherwise
   */
  static async authenticate(email: string, password: string): Promise<any | null> {
    // Find user
    const user = this.findByEmailSync(email);
    
    // Check if user exists
    if (!user) return null;
    
    // Compare password
    const isMatch = await comparePassword(password, user.password);
    
    // Return user without password if authenticated
    if (isMatch) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    
    return null;
  }
}

export default InMemoryUserRepository;
