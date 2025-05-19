import React from 'react';
import { motion } from 'framer-motion';
import { SearchIcon, UsersIcon, ClipboardIcon, StarIcon, FilterIcon, MapPinIcon } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import ProfileCard from '../components/ProfileCard';
const ScoutDashboard: React.FC = () => {
  return <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-1">
          <ProfileCard name="James Okocha" position="Senior Scout" organization="Global Football Network" location="Abuja, Nigeria" verified={true} stats={[{
          label: 'Players Scouted',
          value: 124
        }, {
          label: 'Trials',
          value: 18
        }, {
          label: 'Placements',
          value: 37
        }]} imageSrc="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
          <DashboardCard title="Upcoming Trials" icon={<ClipboardIcon className="h-5 w-5 text-blue-500" />} footerText="Manage all trials" className="mt-6">
            <div className="space-y-3">
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-gray-900">
                    Lagos Talent Search
                  </h4>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                    Oct 15
                  </span>
                </div>
                <div className="flex items-center text-xs text-gray-500 mt-1">
                  <MapPinIcon className="h-3 w-3 mr-1" />
                  <span>National Stadium, Lagos</span>
                </div>
                <div className="mt-2 text-xs">
                  <span className="font-medium text-gray-700">
                    42 applicants
                  </span>
                </div>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-gray-900">
                    Abuja Elite Camp
                  </h4>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                    Nov 3
                  </span>
                </div>
                <div className="flex items-center text-xs text-gray-500 mt-1">
                  <MapPinIcon className="h-3 w-3 mr-1" />
                  <span>Abuja National Stadium</span>
                </div>
                <div className="mt-2 text-xs">
                  <span className="font-medium text-gray-700">
                    28 applicants
                  </span>
                </div>
              </div>
            </div>
          </DashboardCard>
        </div>
        {/* Middle and Right Columns */}
        <div className="lg:col-span-2">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Player Discovery</h2>
              <button className="flex items-center text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg">
                <FilterIcon className="h-4 w-4 mr-1" />
                <span>Filters</span>
              </button>
            </div>
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input type="text" placeholder="Search players by name, position, or location..." className="pl-10 w-full p-2.5 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" />
            </div>
            <div className="space-y-4">
              <PlayerCard name="Ibrahim Mohammed" age={17} position="Midfielder" location="Kano, Nigeria" highlights={3} rating={4.8} skills={['Passing', 'Vision', 'Technical']} imageSrc="https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
              <PlayerCard name="Chioma Nwankwo" age={16} position="Forward" location="Enugu, Nigeria" highlights={5} rating={4.7} skills={['Speed', 'Finishing', 'Dribbling']} imageSrc="https://images.unsplash.com/photo-1539701938214-0d9736e1c16b?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
              <PlayerCard name="David Adeyemi" age={18} position="Defender" location="Lagos, Nigeria" highlights={2} rating={4.5} skills={['Tackling', 'Aerial', 'Strength']} imageSrc="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
            </div>
          </div>
          <DashboardCard title="AI Recommendations" icon={<UsersIcon className="h-5 w-5 text-purple-500" />} footerText="View all recommendations">
            <div className="space-y-3">
              <div className="bg-purple-50 p-3 rounded-lg">
                <h4 className="text-sm font-medium text-gray-900">
                  Midfield Talent Pool
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  Based on your recent scouting activity, we've identified 8
                  promising midfielders in the Lagos area.
                </p>
                <div className="flex overflow-x-auto space-x-2 mt-2 pb-2">
                  {[1, 2, 3, 4].map(i => <div key={i} className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200">
                      <img src={`https://randomuser.me/api/portraits/men/${20 + i}.jpg`} alt="Player" className="w-full h-full rounded-full object-cover" />
                    </div>)}
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-200 flex items-center justify-center">
                    <span className="text-xs font-medium text-purple-800">
                      +4
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <h4 className="text-sm font-medium text-gray-900">
                  Goalkeeping Prospects
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  5 goalkeepers match your criteria for height, reflexes, and
                  distribution skills.
                </p>
                <div className="flex overflow-x-auto space-x-2 mt-2 pb-2">
                  {[1, 2, 3].map(i => <div key={i} className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-200">
                      <img src={`https://randomuser.me/api/portraits/men/${30 + i}.jpg`} alt="Player" className="w-full h-full rounded-full object-cover" />
                    </div>)}
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-200 flex items-center justify-center">
                    <span className="text-xs font-medium text-purple-800">
                      +2
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>;
};
interface PlayerCardProps {
  name: string;
  age: number;
  position: string;
  location: string;
  highlights: number;
  rating: number;
  skills: string[];
  imageSrc: string;
}
const PlayerCard: React.FC<PlayerCardProps> = ({
  name,
  age,
  position,
  location,
  highlights,
  rating,
  skills,
  imageSrc
}) => {
  return <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex">
        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
          <img src={imageSrc} alt={name} className="w-full h-full object-cover" />
        </div>
        <div className="ml-4 flex-grow">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-gray-900">{name}</h4>
            <div className="flex items-center">
              <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
              <span className="text-sm font-medium">{rating}</span>
            </div>
          </div>
          <div className="flex items-center text-sm text-gray-500 mt-1">
            <span>{age} years</span>
            <span className="mx-2">•</span>
            <span>{position}</span>
            <span className="mx-2">•</span>
            <span>{location}</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <div className="flex space-x-2">
              {skills.map((skill, index) => <span key={index} className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded">
                  {skill}
                </span>)}
            </div>
            <div className="text-xs text-blue-600">
              {highlights} highlight{highlights !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default ScoutDashboard;