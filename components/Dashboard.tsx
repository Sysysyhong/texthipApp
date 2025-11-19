
import React from 'react';
import { User, ReadingPlan, View } from '../types';
import { STREAK_VISUALS, DUMMY_PLANS } from '../constants';
import { BookText, BarChart3, Flame, Store, Package } from 'lucide-react';

interface DashboardProps {
  user: User;
  onStartReading: (plan: ReadingPlan) => void;
  navigateTo: (view: View) => void;
}

const StatCard: React.FC<{ label: string; value: string | number; icon: React.ReactNode; onClick?: () => void; }> = ({ label, value, icon, onClick }) => (
    <div 
        className={`bg-gray-800/50 p-4 rounded-lg flex items-center ${onClick ? 'cursor-pointer hover:bg-gray-700/80 transition-colors' : ''}`}
        onClick={onClick}
    >
        <div className="p-3 rounded-full bg-indigo-500/20 mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-400">{label}</p>
            <p className="text-xl font-bold">{value}</p>
        </div>
    </div>
);

const Dashboard: React.FC<DashboardProps> = ({ user, onStartReading, navigateTo }) => {
    const { name, level, exp, expToNextLevel, rankPoints, currentStreak } = user;
    const expPercentage = (exp / expToNextLevel) * 100;
    const streakInfo = STREAK_VISUALS.find(v => currentStreak >= v.min && currentStreak <= v.max) || STREAK_VISUALS[0];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Welcome back, {name}!</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                 <StatCard 
                    label="Level" 
                    value={level} 
                    icon={<img src={`https://api.dicebear.com/8.x/bottts/svg?seed=${user.name}`} alt="avatar" className="w-6 h-6"/>} 
                    onClick={() => navigateTo('profile')}
                 />
                 <StatCard 
                    label="Rank Points" 
                    value={rankPoints.toLocaleString()} 
                    icon={<BarChart3 className="w-6 h-6 text-indigo-400" />} 
                    onClick={() => navigateTo('ranking')}
                 />
                 <StatCard 
                    label="Current Streak" 
                    value={`${currentStreak} Days`} 
                    icon={<Flame className="w-6 h-6 text-indigo-400" />} 
                 />
                 <StatCard 
                    label="Inventory" 
                    value={`${user.titles.length + user.profileItems.length} Items`} 
                    icon={<Package className="w-6 h-6 text-indigo-400" />} 
                    onClick={() => navigateTo('inventory')}
                 />
                 <StatCard 
                    label="Mileage" 
                    value={user.mileage.toLocaleString()} 
                    icon={<Store className="w-6 h-6 text-indigo-400" />} 
                    onClick={() => navigateTo('shop')} 
                />
            </div>

            <div className="bg-gray-800/50 p-6 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">EXP</span>
                    <span className="text-sm text-gray-400">{exp.toLocaleString()} / {expToNextLevel.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2.5">
                    <div className="bg-indigo-500 h-2.5 rounded-full" style={{ width: `${expPercentage}%` }}></div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-800/50 p-6 rounded-lg flex flex-col items-center justify-center text-center">
                    <span className="text-6xl mb-2">{streakInfo.image}</span>
                    <p className={`text-lg font-bold ${streakInfo.color}`}>
                        {currentStreak > 0 ? `${currentStreak}-day reading streak!` : 'Start a new streak!'}
                    </p>
                    <p className="text-gray-400">{streakInfo.label}</p>
                </div>
                
                <div className="bg-gray-800/50 p-6 rounded-lg">
                    <h2 className="text-xl font-bold mb-4 flex items-center"><BookText className="mr-2"/>Today's Reading Plans</h2>
                    <div className="space-y-4">
                        {DUMMY_PLANS.length > 0 ? DUMMY_PLANS.map(plan => (
                             <div key={plan.id} className="bg-gray-700 p-4 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-bold">{plan.book.title}</p>
                                    <p className="text-sm text-gray-400">Goal: {plan.goalValue} minutes</p>
                                </div>
                                <button onClick={() => onStartReading(plan)} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                                    Start
                                </button>
                            </div>
                        )) : (
                            <p className="text-gray-400">No plans for today. Create one in the Planner!</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;