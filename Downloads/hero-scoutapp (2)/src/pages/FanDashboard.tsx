import React from 'react';
import { motion } from 'framer-motion';
import { TrophyIcon, CoinsIcon, HeartIcon, BarChart2Icon, ThumbsUpIcon, MessageSquareIcon, VideoIcon, TrendingUpIcon } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import ProfileCard from '../components/ProfileCard';
const FanDashboard: React.FC = () => {
  return <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-1">
          <ProfileCard name="Ade Johnson" position="Super Fan" location="Ibadan, Nigeria" level={24} stats={[{
          label: 'Following',
          value: 47
        }, {
          label: 'Predictions',
          value: 214
        }, {
          label: 'XP',
          value: 1845
        }]} imageSrc="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
          <div className="mt-6 bg-white rounded-xl shadow-sm p-4 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800">Your NaijaCoins</h3>
              <div className="flex items-center bg-yellow-100 rounded-full px-3 py-1">
                <CoinsIcon className="h-4 w-4 text-yellow-600 mr-1" />
                <span className="text-sm font-medium text-yellow-700">250</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Daily Login</span>
                <span className="text-green-600 font-medium">+5 today</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Prediction Wins</span>
                <span className="text-green-600 font-medium">
                  +45 this week
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Trivia Games</span>
                <span className="text-green-600 font-medium">
                  +20 this week
                </span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button className="bg-green-100 hover:bg-green-200 text-green-800 text-sm font-medium py-2 px-3 rounded-lg">
                Play Trivia
              </button>
              <button className="bg-blue-100 hover:bg-blue-200 text-blue-800 text-sm font-medium py-2 px-3 rounded-lg">
                Make Predictions
              </button>
            </div>
          </div>
        </div>
        {/* Middle and Right Columns */}
        <div className="lg:col-span-2">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-4">Prediction League</h2>
            <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
              <div className="mb-4">
                <h3 className="font-semibold text-gray-800">Today's Matches</h3>
                <p className="text-sm text-gray-600">
                  Make your predictions to earn NaijaCoins
                </p>
              </div>
              <div className="space-y-4">
                <MatchPredictionCard teamA="Lagos City FC" teamB="Kano Stars" time="14:30" logoA="https://via.placeholder.com/40" logoB="https://via.placeholder.com/40" odds={['2.10', '3.25', '2.80']} />
                <MatchPredictionCard teamA="Abuja United" teamB="Calabar Rovers" time="17:00" logoA="https://via.placeholder.com/40" logoB="https://via.placeholder.com/40" odds={['1.95', '3.40', '3.10']} />
                <MatchPredictionCard teamA="Enugu Rangers" teamB="Ibadan Warriors" time="19:45" logoA="https://via.placeholder.com/40" logoB="https://via.placeholder.com/40" odds={['2.50', '3.20', '2.40']} />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DashboardCard title="Trending Videos" icon={<VideoIcon className="h-5 w-5 text-red-500" />} footerText="View all videos">
              <div className="space-y-3">
                <VideoItem title="Amazing free kick by Chukwu" views={1243} likes={287} date="2 hours ago" thumbnail="https://images.unsplash.com/photo-1560272564-c83b66b1ad12?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
                <VideoItem title="Top 5 goals of the week" views={876} likes={124} date="1 day ago" thumbnail="https://images.unsplash.com/photo-1551958219-acbc608c6377?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
              </div>
            </DashboardCard>
            <DashboardCard title="Leaderboard" icon={<TrophyIcon className="h-5 w-5 text-yellow-500" />} footerText="View full leaderboard">
              <div className="space-y-2">
                <LeaderboardItem rank={1} name="Michael Obi" points={2450} imageSrc="https://randomuser.me/api/portraits/men/32.jpg" isCurrentUser={false} />
                <LeaderboardItem rank={2} name="Sarah Adebayo" points={2340} imageSrc="https://randomuser.me/api/portraits/women/44.jpg" isCurrentUser={false} />
                <LeaderboardItem rank={3} name="David Nwachukwu" points={2180} imageSrc="https://randomuser.me/api/portraits/men/67.jpg" isCurrentUser={false} />
                <LeaderboardItem rank={8} name="Ade Johnson" points={1845} imageSrc="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" isCurrentUser={true} />
              </div>
            </DashboardCard>
          </div>
        </div>
      </div>
    </div>;
};
interface MatchPredictionCardProps {
  teamA: string;
  teamB: string;
  time: string;
  logoA: string;
  logoB: string;
  odds: string[];
}
const MatchPredictionCard: React.FC<MatchPredictionCardProps> = ({
  teamA,
  teamB,
  time,
  logoA,
  logoB,
  odds
}) => {
  return <div className="bg-gray-50 p-3 rounded-lg">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-gray-500">Today, {time}</span>
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
          Nigerian Premier League
        </span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-white p-1 flex items-center justify-center">
            <img src={logoA} alt={teamA} className="w-6 h-6 object-contain" />
          </div>
          <span className="ml-2 text-sm font-medium">{teamA}</span>
        </div>
        <span className="text-xs font-bold">VS</span>
        <div className="flex items-center">
          <span className="mr-2 text-sm font-medium">{teamB}</span>
          <div className="w-8 h-8 rounded-full bg-white p-1 flex items-center justify-center">
            <img src={logoB} alt={teamB} className="w-6 h-6 object-contain" />
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <button className="bg-white hover:bg-gray-100 border border-gray-200 rounded p-2 flex flex-col items-center">
          <span className="text-xs text-gray-500 mb-1">Home</span>
          <span className="text-sm font-medium">{odds[0]}</span>
        </button>
        <button className="bg-white hover:bg-gray-100 border border-gray-200 rounded p-2 flex flex-col items-center">
          <span className="text-xs text-gray-500 mb-1">Draw</span>
          <span className="text-sm font-medium">{odds[1]}</span>
        </button>
        <button className="bg-white hover:bg-gray-100 border border-gray-200 rounded p-2 flex flex-col items-center">
          <span className="text-xs text-gray-500 mb-1">Away</span>
          <span className="text-sm font-medium">{odds[2]}</span>
        </button>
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
          <span>{views.toLocaleString()} views</span>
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
interface LeaderboardItemProps {
  rank: number;
  name: string;
  points: number;
  imageSrc: string;
  isCurrentUser: boolean;
}
const LeaderboardItem: React.FC<LeaderboardItemProps> = ({
  rank,
  name,
  points,
  imageSrc,
  isCurrentUser
}) => {
  return <div className={`flex items-center justify-between p-2 rounded-lg ${isCurrentUser ? 'bg-yellow-50' : ''}`}>
      <div className="flex items-center">
        <div className="w-5 text-center mr-2">
          <span className={`text-sm font-medium ${rank <= 3 ? 'text-yellow-500' : 'text-gray-500'}`}>
            {rank}
          </span>
        </div>
        <div className="w-8 h-8 rounded-full overflow-hidden">
          <img src={imageSrc} alt={name} className="w-full h-full object-cover" />
        </div>
        <span className={`ml-2 text-sm ${isCurrentUser ? 'font-medium' : ''}`}>
          {name}
        </span>
      </div>
      <div className="flex items-center">
        <TrophyIcon className="h-3 w-3 text-yellow-500 mr-1" />
        <span className="text-sm font-medium">{points.toLocaleString()}</span>
      </div>
    </div>;
};
export default FanDashboard;