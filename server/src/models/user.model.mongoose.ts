import mongoose, { Document, Schema } from 'mongoose';
import { hashPassword } from '../utils/password.utils';

/**
 * User document interface - extends the Mongoose Document
 */
export interface IUserDocument extends Document {
  email: string;
  password: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * User schema for MongoDB
 */
const UserSchema = new Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
}, { 
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

/**
 * Pre-save hook to hash password before saving
 */
UserSchema.pre('save', async function(next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified('password')) return next();
  
  try {
    // Hash password
    this.password = await hashPassword(this.password);
    next();
  } catch (error) {
    next(error as Error);
  }
});

/**
 * Create and export the User model
 */
const UserModel = mongoose.model<IUserDocument>('User', UserSchema);

export default UserModel;
