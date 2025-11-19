
import React, { useState, useMemo } from 'react';
import { User } from '../types';
import { Trophy } from 'lucide-react';

interface RankingProps {
  currentUser: User;
  allUsers: User[];
}

type RankCategory = 'overall' | 'university' | 'department';

const Ranking: React.FC<RankingProps> = ({ currentUser, allUsers }) => {
  const [category, setCategory] = useState<RankCategory>('overall');

  const getSeason = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth(); // 0-11
    
    // Logic based on prompt:
    // 2025 Jun-Dec (H2) -> Regular Season 1
    // 2026 Jan-Jun (H1) -> Regular Season 2
    // 2026 Jun-Dec (H2) -> Regular Season 3
    
    let seasonNum = (year - 2025) * 2 + (month < 6 ? 0 : 1);
    if (seasonNum < 1) seasonNum = 1; // Default for time before H2 2025

    return `Regular Season ${seasonNum}`;
  };

  const filteredUsers = useMemo(() => {
    switch (category) {
      case 'university':
        return allUsers.filter(u => u.school === currentUser.school);
      case 'department':
        return allUsers.filter(u => u.school === currentUser.school && u.department === currentUser.department);
      case 'overall':
      default:
        return allUsers;
    }
  }, [category, allUsers, currentUser]);

  const currentUserRank = filteredUsers.findIndex(u => u.id === currentUser.id) + 1;

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank === 2) return 'text-gray-300';
    if (rank === 3) return 'text-yellow-600';
    return 'text-gray-400';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center justify-center pb-2">
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600 mb-6 text-center drop-shadow-sm">
            {getSeason()}
        </h2>
        <div className="w-full flex justify-start">
            <h1 className="text-3xl font-bold text-white">Rankings</h1>
        </div>
      </div>

      <div className="flex space-x-2 bg-gray-800 p-1 rounded-lg">
        {(['overall', 'university', 'department'] as RankCategory[]).map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`w-full py-2 px-4 rounded-md text-sm font-semibold capitalize transition-colors ${
              category === cat ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="bg-gray-800/50 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-700/50">
              <tr>
                <th className="p-4 font-semibold">Rank</th>
                <th className="p-4 font-semibold">Player</th>
                <th className="p-4 font-semibold text-right">Points</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.slice(0, 20).map((user, index) => {
                const rank = index + 1;
                return (
                  <tr
                    key={user.id}
                    className={`border-b border-gray-700 ${user.id === currentUser.id ? 'bg-indigo-500/20' : ''}`}
                  >
                    <td className={`p-4 font-bold text-lg ${getRankColor(rank)}`}>
                      <div className="flex items-center">
                          {rank <= 3 && <Trophy className={`w-5 h-5 mr-2 ${getRankColor(rank)}`} />}
                          {rank}
                      </div>
                    </td>
                    <td className="p-4 flex items-center">
                        <img src={`https://api.dicebear.com/8.x/bottts/svg?seed=${user.name}`} alt={user.name} className="w-10 h-10 rounded-full mr-4 bg-gray-700"/>
                        <div>
                            <p className="font-semibold">{user.name}</p>
                            <p className="text-sm text-gray-400">Level {user.level}</p>
                        </div>
                    </td>
                    <td className="p-4 font-semibold text-right">{user.rankPoints.toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      
       {currentUserRank > 0 && (
          <div className="sticky bottom-20 md:bottom-4">
              <div className="bg-indigo-600 p-4 rounded-lg flex items-center justify-between shadow-lg">
                <div className="flex items-center">
                  <span className="font-bold text-lg mr-4">{currentUserRank}</span>
                   <img src={`https://api.dicebear.com/8.x/bottts/svg?seed=${currentUser.name}`} alt={currentUser.name} className="w-10 h-10 rounded-full mr-4 bg-indigo-400"/>
                  <div>
                    <p className="font-bold">Your Rank</p>
                    <p className="text-sm text-indigo-200">{currentUser.name}</p>
                  </div>
                </div>
                <p className="font-bold text-lg">{currentUser.rankPoints.toLocaleString()} pts</p>
              </div>
          </div>
       )}

    </div>
  );
};

export default Ranking;
