import React from 'react';
import { motion } from 'framer-motion';
import { VideoIcon, TrophyIcon, ActivityIcon, MessageSquareIcon, BookmarkIcon, BarChart2Icon, UploadIcon, HeartIcon } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import StatCard from '../components/StatCard';
import ProfileCard from '../components/ProfileCard';
const PlayerDashboard: React.FC = () => {
  return <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-1">
          <ProfileCard name="Chukwuemeka Obi" position="Forward" age={19} location="Lagos, Nigeria" verified={true} stats={[{
          label: 'Goals',
          value: 12
        }, {
          label: 'Assists',
          value: 8
        }, {
          label: 'Matches',
          value: 24
        }]} imageSrc="https://images.unsplash.com/photo-1581122584612-713f89daa8eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
          <div className="mt-6">
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex flex-col items-center justify-center bg-green-100 hover:bg-green-200 p-3 rounded-lg transition-colors">
                <UploadIcon className="h-6 w-6 text-green-700 mb-1" />
                <span className="text-xs text-green-800 font-medium">
                  Upload Video
                </span>
              </button>
              <button className="flex flex-col items-center justify-center bg-blue-100 hover:bg-blue-200 p-3 rounded-lg transition-colors">
                <TrophyIcon className="h-6 w-6 text-blue-700 mb-1" />
                <span className="text-xs text-blue-800 font-medium">
                  Apply for Trial
                </span>
              </button>
              <button className="flex flex-col items-center justify-center bg-purple-100 hover:bg-purple-200 p-3 rounded-lg transition-colors">
                <MessageSquareIcon className="h-6 w-6 text-purple-700 mb-1" />
                <span className="text-xs text-purple-800 font-medium">
                  Messages
                </span>
              </button>
              <button className="flex flex-col items-center justify-center bg-amber-100 hover:bg-amber-200 p-3 rounded-lg transition-colors">
                <BookmarkIcon className="h-6 w-6 text-amber-700 mb-1" />
                <span className="text-xs text-amber-800 font-medium">
                  Watchlist
                </span>
              </button>
            </div>
          </div>
        </div>
        {/* Middle and Right Columns */}
        <div className="lg:col-span-2">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-4">Performance Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <StatCard title="Fitness Level" value="87%" trend="up" />
              <StatCard title="Shooting Accuracy" value="72%" trend="up" />
              <StatCard title="Pass Completion" value="81%" trend="neutral" />
            </div>
          </div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-4">Upcoming Trials</h2>
            <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
              <div className="divide-y">
                <TrialItem academy="Lagos City FC Academy" date="Oct 15, 2023" location="National Stadium, Lagos" status="Applied" />
                <TrialItem academy="Shooting Stars Academy" date="Oct 22, 2023" location="Lekan Salami Stadium, Ibadan" status="Accepted" highlighted={true} />
                <TrialItem academy="Eagles Foundation" date="Nov 5, 2023" location="Abuja National Stadium" status="Open" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DashboardCard title="Recent Highlights" icon={<VideoIcon className="h-5 w-5 text-red-500" />} footerText="Upload new highlight" footerIcon={<UploadIcon className="h-4 w-4" />}>
              <div className="space-y-3">
                <VideoItem title="Goal vs. Unity FC" views={234} likes={42} date="2 days ago" thumbnail="https://images.unsplash.com/photo-1560272564-c83b66b1ad12?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
                <VideoItem title="Dribbling Skills Compilation" views={187} likes={31} date="1 week ago" thumbnail="https://images.unsplash.com/photo-1551958219-acbc608c6377?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
              </div>
            </DashboardCard>
            <DashboardCard title="Player Growth Hub" icon={<BarChart2Icon className="h-5 w-5 text-green-500" />} footerText="View all tips" footerIcon={<BookmarkIcon className="h-4 w-4" />}>
              <div className="space-y-3">
                <TipItem title="Recovery Nutrition After Training" category="Health" readTime="5 min read" />
                <TipItem title="Mental Preparation Before Big Games" category="Mindset" readTime="7 min read" />
              </div>
            </DashboardCard>
          </div>
        </div>
      </div>
    </div>;
};
interface TrialItemProps {
  academy: string;
  date: string;
  location: string;
  status: string;
  highlighted?: boolean;
}
const TrialItem: React.FC<TrialItemProps> = ({
  academy,
  date,
  location,
  status,
  highlighted
}) => {
  const getStatusClass = () => {
    switch (status) {
      case 'Applied':
        return 'bg-blue-100 text-blue-800';
      case 'Accepted':
        return 'bg-green-100 text-green-800';
      case 'Open':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  return <div className={`py-3 ${highlighted ? 'bg-green-50' : ''}`}>
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-medium text-gray-900">{academy}</h4>
          <div className="flex items-center text-sm text-gray-500 mt-1">
            <span>{date}</span>
            <span className="mx-2">•</span>
            <span>{location}</span>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusClass()}`}>
          {status}
        </div>
      </div>
    </div>;
};
interface VideoItemProps {
  title: string;
  views: number;
  likes: number;
  date: string;
  thumbnail: string;
}
const VideoItem: React.FC<VideoItemProps> = ({
  title,
  views,
  likes,
  date,
  thumbnail
}) => {
  return <div className="flex items-center">
      <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0">
        <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="ml-3 flex-grow">
        <h4 className="text-sm font-medium text-gray-900">{title}</h4>
        <div className="flex items-center text-xs text-gray-500 mt-1">
          <span>{views} views</span>
          <span className="mx-1">•</span>
          <div className="flex items-center">
            <HeartIcon className="h-3 w-3 text-red-500 mr-1" />
            <span>{likes}</span>
          </div>
          <span className="mx-1">•</span>
          <span>{date}</span>
        </div>
      </div>
    </div>;
};
interface TipItemProps {
  title: string;
  category: string;
  readTime: string;
}
const TipItem: React.FC<TipItemProps> = ({
  title,
  category,
  readTime
}) => {
  return <div className="bg-gray-50 p-3 rounded-lg">
      <h4 className="text-sm font-medium text-gray-900">{title}</h4>
      <div className="flex items-center text-xs text-gray-500 mt-1">
        <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded">
          {category}
        </span>
        <span className="mx-2">•</span>
        <span>{readTime}</span>
      </div>
    </div>;
};
export default PlayerDashboard;