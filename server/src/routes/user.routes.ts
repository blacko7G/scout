import express from 'express';
import { authenticateToken } from '../middleware/auth.middleware';
import UserRepository from '../repositories/user.repository';

const router = express.Router();

/**
 * @route   GET /api/users/profile
 * @desc    Get user profile
 * @access  Private (requires authentication)
 */
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    // The user ID is available from the token payload
    const userId = req.user?.id;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'User ID not found in token'
      });
    }
    
    // Get user from database (without password)
    const user = await UserRepository.findById(userId);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

/**
 * @route   GET /api/users/secure-data
 * @desc    Get protected data (example of protected route)
 * @access  Private (requires authentication)
 */
router.get('/secure-data', authenticateToken, (req, res) => {
  // This route is protected and can only be accessed with a valid JWT token
  res.status(200).json({
    success: true,
    message: 'You have access to protected data',
    data: {
      sensitiveInfo: "This is protected information only for authenticated users",
      userEmail: req.user?.email
    }
  });
});

export default router;
