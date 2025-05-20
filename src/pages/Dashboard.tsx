import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/api.service';

/**
 * Dashboard page component (protected route)
 */
const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [secureData, setSecureData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch protected data on component mount
  useEffect(() => {
    const fetchSecureData = async () => {
      try {
        setIsLoading(true);
        const data = await apiService.get('/users/secure-data');
        setSecureData(data);
        setError(null);
      } catch (err: any) {
        console.error('Error fetching secure data:', err);
        setError('Failed to load secure data. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchSecureData();
  }, []);

  // Handle logout
  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="container mx-auto flex items-center justify-between p-4">
          <h1 className="text-xl font-semibold text-gray-800">HeroUI Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              Welcome, <span className="font-medium">{user?.name}</span>
            </span>
            <button
              onClick={handleLogout}
              className="rounded-md bg-red-600 px-4 py-2 text-sm text-white hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800">Your Profile</h2>
          <div className="mt-4 rounded-lg bg-white p-6 shadow">
            <div className="mb-4 grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium text-gray-800">{user?.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium text-gray-800">{user?.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Protected Data Section */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Protected Data</h2>
          <div className="mt-4 rounded-lg bg-white p-6 shadow">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-blue-600 border-t-transparent"></div>
                <span className="ml-2">Loading secure data...</span>
              </div>
            ) : error ? (
              <div className="py-4 text-red-500">{error}</div>
            ) : (
              <div className="overflow-hidden rounded-md bg-gray-50 p-4">
                <h3 className="mb-2 text-lg font-medium text-gray-800">Secure Information</h3>
                <pre className="overflow-x-auto whitespace-pre-wrap text-sm text-gray-700">
                  {JSON.stringify(secureData, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
