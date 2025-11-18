
import React, { useState } from 'react';
import { User, ShopItem } from '../types';
import { Store, Gem } from 'lucide-react';

interface ShopProps {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
  items: ShopItem[];
}

const Shop: React.FC<ShopProps> = ({ user, setUser, items }) => {
  const [message, setMessage] = useState('');

  const handlePurchase = (item: ShopItem) => {
    if (user.mileage < item.price) {
      setMessage("Not enough mileage!");
      setTimeout(() => setMessage(''), 3000);
      return;
    }
    if (item.type === 'title' && user.titles.includes(item.name)) {
      setMessage("You already own this title!");
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setUser(prevUser => {
        const updatedUser = { ...prevUser };
        updatedUser.mileage -= item.price;
        if (item.type === 'title') {
            updatedUser.titles = [...updatedUser.titles, item.name];
        } else {
            updatedUser.profileItems = [...updatedUser.profileItems, item.name];
        }
        return updatedUser;
    });

    setMessage(`Successfully purchased ${item.name}!`);
    setTimeout(() => setMessage(''), 3000);
  };
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-gray-800/50 p-4 rounded-lg">
        <h1 className="text-3xl font-bold">Item Shop</h1>
        <div className="flex items-center bg-yellow-400/10 text-yellow-300 font-bold py-2 px-4 rounded-lg">
          <Gem className="w-5 h-5 mr-2" />
          <span>{user.mileage.toLocaleString()} Mileage</span>
        </div>
      </div>
      
      {message && (
        <div className="p-4 text-center bg-indigo-500/50 rounded-lg font-semibold">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item.id} className="bg-gray-800 rounded-lg p-6 flex flex-col border border-gray-700">
            <div className="flex-grow">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h2 className="text-xl font-bold">{item.name}</h2>
              <p className="text-gray-400 text-sm mb-4">{item.description}</p>
              {item.isLimited && <p className="text-xs font-bold text-red-400 mb-2">LIMITED</p>}
            </div>
            <button
              onClick={() => handlePurchase(item)}
              disabled={(item.type === 'title' && user.titles.includes(item.name)) || user.mileage < item.price}
              className="mt-4 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <Gem className="w-4 h-4 mr-2" />
              {user.titles.includes(item.name) ? 'Owned' : item.price.toLocaleString()}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
