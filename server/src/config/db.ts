import mongoose from 'mongoose';

/**
 * MongoDB connection function
 * Connects to MongoDB using environment variables or default values
 */
export const connectDB = async (): Promise<void> => {
  try {
    // Get MongoDB URI from environment variables or use default
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/heroui';
    
    console.log(`Attempting to connect to MongoDB at: ${mongoURI}`);
    
    // Connect to MongoDB
    const conn = await mongoose.connect(mongoURI);
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    console.log(`MongoDB Database Name: ${conn.connection.name}`);
    console.log(`MongoDB Connection State: ${conn.connection.readyState === 1 ? 'Connected' : 'Disconnected'}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error instanceof Error ? error.message : 'Unknown error'}`);
    // Log detailed error information if available
    if (error instanceof Error && error.stack) {
      console.error(`Stack trace: ${error.stack}`);
    }
    
    // Exit process with failure
    process.exit(1);
  }
};

export default connectDB;
