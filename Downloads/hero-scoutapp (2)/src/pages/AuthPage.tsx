import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserIcon, LockIcon, MailIcon } from 'lucide-react';
interface AuthPageProps {
  userRole: string | null;
  onLogin: () => void;
}
const AuthPage: React.FC<AuthPageProps> = ({
  userRole,
  onLogin
}) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    // Redirect based on role
    if (userRole) {
      navigate(`/${userRole.toLowerCase()}`);
    }
  };
  const getRoleTitle = () => {
    switch (userRole) {
      case 'player':
        return 'Player';
      case 'scout':
        return 'Scout';
      case 'academy':
        return 'Academy';
      case 'fan':
        return 'Fan';
      default:
        return 'User';
    }
  };
  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
  };
  return <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-800 to-green-600 px-4">
      <motion.div initial={{
      opacity: 0,
      scale: 0.95
    }} animate={{
      opacity: 1,
      scale: 1
    }} transition={{
      duration: 0.5
    }} className="bg-white rounded-xl shadow-xl overflow-hidden max-w-md w-full">
        <div className="bg-green-700 p-6 text-white text-center">
          <h2 className="text-2xl font-bold mb-1">NaijaScout</h2>
          <p className="text-sm opacity-90">
            {isLogin ? 'Welcome back!' : 'Create your account'}
          </p>
        </div>
        <div className="p-6">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <UserIcon className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <h3 className="text-xl font-bold text-center mb-6">
            {isLogin ? `${getRoleTitle()} Login` : `Register as ${getRoleTitle()}`}
          </h3>
          <form onSubmit={handleSubmit}>
            {!isLogin && <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <UserIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} className="pl-10 w-full p-2.5 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" placeholder="Enter your full name" />
                </div>
              </div>}
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-medium mb-1">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MailIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="pl-10 w-full p-2.5 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" placeholder="Enter your email" />
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-medium mb-1">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="pl-10 w-full p-2.5 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" placeholder={isLogin ? 'Enter your password' : 'Create a password'} />
              </div>
            </div>
            <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors">
              {isLogin ? 'Login' : 'Create Account'}
            </button>
          </form>
          <div className="mt-4 text-center">
            <button onClick={toggleAuthMode} className="text-green-600 hover:text-green-800 text-sm font-medium">
              {isLogin ? "Don't have an account? Register" : 'Already have an account? Login'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>;
};
export default AuthPage;