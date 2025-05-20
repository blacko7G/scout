import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// Import SimpleTestPage with no external dependencies
import SimpleTestPage from './pages/SimpleTestPage';
import Login from './pages/auth/login';
import Register from './pages/auth/register';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Simple test page with no external dependencies */}
        <Route path="/test" element={<SimpleTestPage />} />
        
        {/* Auth routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Default redirect to test page for troubleshooting */}
        <Route path="/" element={<Navigate to="/test" replace />} />
        <Route path="*" element={<Navigate to="/test" replace />} />
      </Routes>
    </Router>
  );
}
