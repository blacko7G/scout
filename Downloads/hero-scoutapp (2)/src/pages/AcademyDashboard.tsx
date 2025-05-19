import React from 'react';
import { motion } from 'framer-motion';
import { UsersIcon, CalendarIcon, CheckCircleIcon, XCircleIcon, ClockIcon, BarChart2Icon } from 'lucide-react';
import DashboardCard from '../components/DashboardCard';
import ProfileCard from '../components/ProfileCard';
const AcademyDashboard: React.FC = () => {
  return <div className="container mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-1">
          <ProfileCard name="Eagles Football Academy" position="Youth Development Center" location="Lagos, Nigeria" verified={true} stats={[{
          label: 'Players',
          value: 86
        }, {
          label: 'Coaches',
          value: 12
        }, {
          label: 'Graduates',
          value: 124
        }]} imageSrc="https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
          <DashboardCard title="Academy Performance" icon={<BarChart2Icon className="h-5 w-5 text-green-500" />} className="mt-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Tournament Success
                </span>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{
                  width: '75%'
                }}></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Player Development
                </span>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{
                  width: '85%'
                }}></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Professional Placements
                </span>
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{
                  width: '60%'
                }}></div>
                </div>
              </div>
            </div>
          </DashboardCard>
        </div>
        {/* Middle and Right Columns */}
        <div className="lg:col-span-2">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-4">Upcoming Trials</h2>
            <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-gray-800">
                  October Talent Search
                </h3>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                  Oct 15-16, 2023
                </span>
              </div>
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <CalendarIcon className="h-4 w-4 mr-1" />
                <span>42 applications received</span>
              </div>
              <div className="flex space-x-2 mb-4">
                <button className="flex items-center justify-center bg-green-100 hover:bg-green-200 text-green-800 px-3 py-1.5 rounded text-sm font-medium">
                  <CheckCircleIcon className="h-4 w-4 mr-1" />
                  <span>Accept</span>
                </button>
                <button className="flex items-center justify-center bg-red-100 hover:bg-red-200 text-red-800 px-3 py-1.5 rounded text-sm font-medium">
                  <XCircleIcon className="h-4 w-4 mr-1" />
                  <span>Reject</span>
                </button>
                <button className="flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-gray-800 px-3 py-1.5 rounded text-sm font-medium">
                  <ClockIcon className="h-4 w-4 mr-1" />
                  <span>Shortlist</span>
                </button>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                  Recent Applications
                </h4>
                <div className="space-y-3">
                  <ApplicantItem name="Ibrahim Mohammed" age={17} position="Midfielder" status="New" imageSrc="https://images.unsplash.com/photo-1590577976322-3d2d6e2130d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
                  <ApplicantItem name="David Adeyemi" age={18} position="Defender" status="Shortlisted" imageSrc="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
                  <ApplicantItem name="Chioma Nwankwo" age={16} position="Forward" status="New" imageSrc="https://images.unsplash.com/photo-1539701938214-0d9736e1c16b?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80" />
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DashboardCard title="Team Roster" icon={<UsersIcon className="h-5 w-5 text-blue-500" />} footerText="Manage full roster">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">U-15 Team</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                    24 players
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">U-17 Team</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                    18 players
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">U-20 Team</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                    22 players
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Senior Team</span>
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                    22 players
                  </span>
                </div>
              </div>
            </DashboardCard>
            <DashboardCard title="Recent Achievements" icon={<CalendarIcon className="h-5 w-5 text-purple-500" />} footerText="View all achievements">
              <div className="space-y-3">
                <div className="bg-purple-50 p-3 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-900">
                    Lagos Youth Cup
                  </h4>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <span>Champions - U-17 Division</span>
                    <span className="mx-2">•</span>
                    <span>August 2023</span>
                  </div>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <h4 className="text-sm font-medium text-gray-900">
                    National School Games
                  </h4>
                  <div className="flex items-center text-xs text-gray-500 mt-1">
                    <span>Runners-up - U-15 Division</span>
                    <span className="mx-2">•</span>
                    <span>July 2023</span>
                  </div>
                </div>
              </div>
            </DashboardCard>
          </div>
        </div>
      </div>
    </div>;
};
interface ApplicantItemProps {
  name: string;
  age: number;
  position: string;
  status: string;
  imageSrc: string;
}
const ApplicantItem: React.FC<ApplicantItemProps> = ({
  name,
  age,
  position,
  status,
  imageSrc
}) => {
  const getStatusClass = () => {
    switch (status) {
      case 'New':
        return 'bg-blue-100 text-blue-800';
      case 'Shortlisted':
        return 'bg-yellow-100 text-yellow-800';
      case 'Accepted':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  return <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
      <div className="flex items-center">
        <div className="w-10 h-10 rounded-full overflow-hidden">
          <img src={imageSrc} alt={name} className="w-full h-full object-cover" />
        </div>
        <div className="ml-3">
          <h4 className="text-sm font-medium text-gray-900">{name}</h4>
          <div className="flex items-center text-xs text-gray-500">
            <span>{age} years</span>
            <span className="mx-1">•</span>
            <span>{position}</span>
          </div>
        </div>
      </div>
      <div className={`px-2 py-0.5 rounded text-xs font-medium ${getStatusClass()}`}>
        {status}
      </div>
    </div>;
};
export default AcademyDashboard;