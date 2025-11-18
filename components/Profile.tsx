
import React from 'react';
import { User } from '../types';
import { Award, Book, Clock, Star } from 'lucide-react';

interface ProfileProps {
  user: User;
}

const ProfileStat: React.FC<{ icon: React.ReactNode; label: string; value: string | number }> = ({ icon, label, value }) => (
    <div className="flex items-center bg-gray-800/50 p-4 rounded-lg">
        <div className="mr-4 text-indigo-400">{icon}</div>
        <div>
            <p className="text-sm text-gray-400">{label}</p>
            <p className="text-lg font-bold">{value}</p>
        </div>
    </div>
);

const Profile: React.FC<ProfileProps> = ({ user }) => {
    const { name, level, school, department, titles, totalReadingTime } = user;
    const readingHours = (totalReadingTime / 3600).toFixed(1);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
                <div className="relative">
                    <img
                        src={`https://api.dicebear.com/8.x/bottts/svg?seed=${user.name}&backgroundColor=6366f1,c084fc,f87171`}
                        alt={name}
                        className="w-32 h-32 rounded-full border-4 border-indigo-500 shadow-lg"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-gray-800 px-3 py-1 rounded-full border-2 border-indigo-500 font-bold text-lg">
                        {level}
                    </div>
                </div>
                <div>
                    <h1 className="text-4xl font-bold">{name}</h1>
                    <p className="text-gray-400">{school} - {department}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <ProfileStat icon={<Clock className="w-8 h-8" />} label="Total Reading Time" value={`${readingHours} hours`} />
                <ProfileStat icon={<Book className="w-8 h-8" />} label="Plans Completed" value={user.completedPlans} />
                <ProfileStat icon={<Star className="w-8 h-8" />} label="Highest Streak" value="30 Days" /> 
            </div>

            <div className="bg-gray-800/50 p-6 rounded-lg">
                <h2 className="text-2xl font-bold mb-4 flex items-center"><Award className="mr-3 text-yellow-400"/>Collected Titles</h2>
                <div className="flex flex-wrap gap-2">
                    {titles.length > 0 ? titles.map(title => (
                        <span key={title} className="bg-indigo-500/30 text-indigo-300 text-sm font-medium px-3 py-1 rounded-full">
                            {title}
                        </span>
                    )) : (
                        <p className="text-gray-400">No titles collected yet. Visit the shop!</p>
                    )}
                </div>
            </div>
            
            <div className="bg-gray-800/50 p-6 rounded-lg">
                <h2 className="text-2xl font-bold mb-4">Reading History</h2>
                <p className="text-gray-400">Feature coming soon...</p>
            </div>
        </div>
    );
};

export default Profile;
