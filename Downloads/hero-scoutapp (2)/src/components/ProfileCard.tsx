import React from 'react';
import { BadgeCheckIcon, MapPinIcon, StarIcon } from 'lucide-react';
interface ProfileCardProps {
  name: string;
  position: string;
  age?: number;
  location: string;
  organization?: string;
  verified?: boolean;
  level?: number;
  stats: {
    label: string;
    value: number;
  }[];
  imageSrc: string;
}
const ProfileCard: React.FC<ProfileCardProps> = ({
  name,
  position,
  age,
  location,
  organization,
  verified = false,
  level,
  stats,
  imageSrc
}) => {
  return <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
      <div className="h-24 bg-gradient-to-r from-green-600 to-green-400"></div>
      <div className="relative px-4 pb-4">
        <div className="absolute -top-12 left-4">
          <div className="w-24 h-24 rounded-full border-4 border-white overflow-hidden">
            <img src={imageSrc} alt={name} className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="pt-14">
          <div className="flex items-center">
            <h2 className="text-xl font-bold text-gray-900">{name}</h2>
            {verified && <BadgeCheckIcon className="h-5 w-5 text-blue-500 ml-1" />}
          </div>
          <div className="flex items-center text-gray-600 mt-1">
            <span>{position}</span>
            {age && <>
                <span className="mx-1">•</span>
                <span>{age} years</span>
              </>}
          </div>
          {organization && <div className="text-gray-600 mt-1">{organization}</div>}
          <div className="flex items-center text-gray-600 mt-1">
            <MapPinIcon className="h-4 w-4 mr-1" />
            <span>{location}</span>
          </div>
          {level && <div className="flex items-center mt-2">
              <div className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded flex items-center">
                <StarIcon className="h-3 w-3 mr-1" />
                <span>Level {level}</span>
              </div>
            </div>}
          <div className="grid grid-cols-3 gap-2 mt-4">
            {stats.map((stat, index) => <div key={index} className="text-center">
                <div className="text-xl font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>)}
          </div>
        </div>
      </div>
    </div>;
};
export default ProfileCard;