/**
 * Test script for authentication and email validation
 * Run with: node src/scripts/testAuth.js
 */
const fetch = require('node-fetch');

// API base URL
const API_URL = 'http://localhost:5000/api';

// Test user data with various email domains
const testUsers = [
  {
    name: 'Valid Gmail User',
    email: 'test.user@gmail.com',
    password: 'Password123!',
    expected: 'SUCCESS'
  },
  {
    name: 'Valid Outlook User',
    email: 'test.user@outlook.com',
    password: 'Password123!',
    expected: 'SUCCESS'
  },
  {
    name: 'Invalid ProtonMail User',
    email: 'test.user@protonmail.com',
    password: 'Password123!',
    expected: 'FAIL'
  },
  {
    name: 'Invalid TempMail User',
    email: 'test.user@temp-mail.org',
    password: 'Password123!',
    expected: 'FAIL'
  }
];

/**
 * Register a user
 * @param {Object} userData - User data
 * @returns {Promise<Object>} Response data
 */
async function registerUser(userData) {
  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: userData.name,
        email: userData.email,
        password: userData.password
      })
    });
    
    return await response.json();
  } catch (error) {
    console.error('Error registering user:', error);
    return { success: false, message: 'Request failed' };
  }
}

/**
 * Login a user
 * @param {Object} userData - User credentials
 * @returns {Promise<Object>} Response data with token
 */
async function loginUser(userData) {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: userData.email,
        password: userData.password
      })
    });
    
    return await response.json();
  } catch (error) {
    console.error('Error logging in:', error);
    return { success: false, message: 'Request failed' };
  }
}

/**
 * Access a protected route
 * @param {string} token - JWT token
 * @returns {Promise<Object>} Response data
 */
async function accessProtectedRoute(token) {
  try {
    const response = await fetch(`${API_URL}/users/secure-data`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    return await response.json();
  } catch (error) {
    console.error('Error accessing protected route:', error);
    return { success: false, message: 'Request failed' };
  }
}

/**
 * Run the test script
 */
async function runTests() {
  console.log('🔒 TESTING EMAIL SECURITY AND AUTHENTICATION 🔒\n');
  
  for (const user of testUsers) {
    console.log(`\n📝 Testing user: ${user.name} (${user.email})`);
    console.log(`Expected: ${user.expected}`);
    
    // Try to register
    const registerResult = await registerUser(user);
    console.log('Registration result:', registerResult);
    
    if (registerResult.success) {
      console.log('✅ Registration successful');
      
      // Try to login
      const loginResult = await loginUser(user);
      console.log('Login result:', loginResult.success ? '✅ Success' : '❌ Failed');
      
      if (loginResult.success && loginResult.token) {
        // Try to access protected route
        const protectedResult = await accessProtectedRoute(loginResult.token);
        console.log('Protected route access:', protectedResult.success ? '✅ Success' : '❌ Failed');
      }
    } else {
      if (user.expected === 'FAIL') {
        console.log('✅ Registration failed as expected (email security working)');
      } else {
        console.log('❌ Registration failed unexpectedly');
      }
    }
    
    console.log('-------------------------------------------');
  }
}

// Run the tests
runTests();
