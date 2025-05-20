import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Test page to verify routing is working
 */
const TestPage: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">
        <h1 className="mb-4 text-center text-2xl font-bold text-gray-800">Test Page</h1>
        <p className="mb-6 text-center text-gray-600">
          If you can see this page, routing is working correctly.
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            to="/login"
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Go to Login
          </Link>
          <Link
            to="/register"
            className="rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            Go to Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TestPage;
