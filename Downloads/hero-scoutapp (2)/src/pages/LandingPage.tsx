import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserIcon, SearchIcon, SchoolIcon, HeartIcon } from 'lucide-react';
interface LandingPageProps {
  onRoleSelect: (role: string) => void;
}
const LandingPage: React.FC<LandingPageProps> = ({
  onRoleSelect
}) => {
  const navigate = useNavigate();
  const handleRoleSelect = (role: string) => {
    onRoleSelect(role);
    navigate('/auth');
  };
  return <div className="min-h-screen bg-gradient-to-b from-green-800 to-green-600 text-white">
      <div className="container mx-auto px-4 py-12">
        <motion.div initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.5
      }} className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">NaijaScout</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            The ultimate platform connecting Nigerian football talent with
            opportunities worldwide
          </p>
        </motion.div>
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.5,
        delay: 0.2
      }} className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">
            Choose Your Role
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <RoleCard title="Player" description="Showcase your talent, track your progress, and connect with scouts" icon={<UserIcon className="h-8 w-8" />} onClick={() => handleRoleSelect('player')} delay={0} />
            <RoleCard title="Scout" description="Discover promising talent, create scouting reports, and manage trials" icon={<SearchIcon className="h-8 w-8" />} onClick={() => handleRoleSelect('scout')} delay={0.1} />
            <RoleCard title="Academy" description="Manage your academy profile, organize trials, and develop young talent" icon={<SchoolIcon className="h-8 w-8" />} onClick={() => handleRoleSelect('academy')} delay={0.2} />
            <RoleCard title="Fan" description="Follow players, make predictions, and engage with the Nigerian football community" icon={<HeartIcon className="h-8 w-8" />} onClick={() => handleRoleSelect('fan')} delay={0.3} />
          </div>
        </motion.div>
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 0.5,
        delay: 0.8
      }} className="mt-16 text-center">
          <p className="text-sm opacity-80">
            &copy; 2023 NaijaScout. All rights reserved.
          </p>
        </motion.div>
      </div>
    </div>;
};
interface RoleCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  delay: number;
}
const RoleCard: React.FC<RoleCardProps> = ({
  title,
  description,
  icon,
  onClick,
  delay
}) => {
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.5,
    delay: 0.3 + delay
  }} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 hover:bg-opacity-20 transition-all cursor-pointer border border-white border-opacity-20" onClick={onClick} whileHover={{
    scale: 1.03
  }} whileTap={{
    scale: 0.98
  }}>
      <div className="flex items-center mb-4">
        <div className="bg-white bg-opacity-20 p-3 rounded-lg mr-4">{icon}</div>
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      <p className="text-white text-opacity-80">{description}</p>
    </motion.div>;
};
export default LandingPage;