import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MenuIcon, XIcon, UserIcon, TrophyIcon, CoinsIcon, BellIcon } from 'lucide-react';
interface NavbarProps {
  userRole: string | null;
}
const Navbar: React.FC<NavbarProps> = ({
  userRole
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  const getRoleDashboardPath = () => {
    if (!userRole) return '/';
    return `/${userRole.toLowerCase()}`;
  };
  const getNavTitle = () => {
    const path = location.pathname;
    if (path.includes('player')) return 'Player Dashboard';
    if (path.includes('scout')) return 'Scout Dashboard';
    if (path.includes('academy')) return 'Academy Dashboard';
    if (path.includes('fan')) return 'Fan Dashboard';
    return 'NaijaScout';
  };
  return <nav className="bg-green-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to={getRoleDashboardPath()} className="flex-shrink-0">
              <span className="text-xl font-bold">NaijaScout</span>
            </Link>
            <div className="hidden md:block ml-4">
              <span className="text-lg font-medium">{getNavTitle()}</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center bg-green-700 rounded-full px-3 py-1">
              <CoinsIcon className="h-4 w-4 text-yellow-400 mr-1" />
              <span className="text-sm font-medium">250</span>
            </div>
            <div className="relative">
              <BellIcon className="h-6 w-6 text-white" />
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                3
              </span>
            </div>
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center">
                <UserIcon className="h-5 w-5" />
              </div>
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={toggleMenu} className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-green-700 focus:outline-none">
              {isOpen ? <XIcon className="block h-6 w-6" /> : <MenuIcon className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && <div className="md:hidden bg-green-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <div className="flex items-center justify-between px-3 py-2">
              <div className="flex items-center">
                <div className="h-8 w-8 rounded-full bg-green-600 flex items-center justify-center">
                  <UserIcon className="h-5 w-5" />
                </div>
                <span className="ml-2 text-sm font-medium">My Profile</span>
              </div>
            </div>
            <div className="flex items-center justify-between px-3 py-2">
              <div className="flex items-center">
                <CoinsIcon className="h-5 w-5 text-yellow-400" />
                <span className="ml-2 text-sm font-medium">250 NaijaCoins</span>
              </div>
            </div>
            <div className="flex items-center justify-between px-3 py-2">
              <div className="flex items-center">
                <BellIcon className="h-5 w-5" />
                <span className="ml-2 text-sm font-medium">Notifications</span>
              </div>
              <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-medium leading-none text-white bg-red-600 rounded-full">
                3
              </span>
            </div>
          </div>
        </div>}
    </nav>;
};
export default Navbar;