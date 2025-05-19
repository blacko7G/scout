import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PlayerDashboard from './pages/PlayerDashboard';
import ScoutDashboard from './pages/ScoutDashboard';
import AcademyDashboard from './pages/AcademyDashboard';
import FanDashboard from './pages/FanDashboard';
import Navbar from './components/Navbar';
import AuthPage from './pages/AuthPage';
export function App() {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const handleRoleSelect = (role: string) => {
    setUserRole(role);
  };
  const handleLogin = () => {
    setIsAuthenticated(true);
  };
  return <Router>
      <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 to-white">
        {isAuthenticated && <Navbar userRole={userRole} />}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage onRoleSelect={handleRoleSelect} />} />
            <Route path="/auth" element={<AuthPage userRole={userRole} onLogin={handleLogin} />} />
            <Route path="/player" element={isAuthenticated && userRole === 'player' ? <PlayerDashboard /> : <Navigate to="/" />} />
            <Route path="/scout" element={isAuthenticated && userRole === 'scout' ? <ScoutDashboard /> : <Navigate to="/" />} />
            <Route path="/academy" element={isAuthenticated && userRole === 'academy' ? <AcademyDashboard /> : <Navigate to="/" />} />
            <Route path="/fan" element={isAuthenticated && userRole === 'fan' ? <FanDashboard /> : <Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>;
}