import React from 'react';
import { User } from '../types';
import { Package, Award } from 'lucide-react';

interface InventoryProps {
    user: User;
}

const Inventory: React.FC<InventoryProps> = ({ user }) => {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">My Inventory</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                    <h2 className="text-xl font-bold mb-4 flex items-center text-yellow-400">
                        <Award className="mr-2"/> Titles
                    </h2>
                    <div className="space-y-2">
                        {user.titles.length > 0 ? user.titles.map((title, index) => (
                            <div key={index} className="bg-gray-700 p-4 rounded-lg flex items-center justify-between">
                                <span className="font-medium text-lg">{title}</span>
                                <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded">Title</span>
                            </div>
                        )) : (
                            <p className="text-gray-400">No titles collected yet. Check out the Shop!</p>
                        )}
                    </div>
                </div>

                <div className="bg-gray-800/50 p-6 rounded-lg border border-gray-700">
                     <h2 className="text-xl font-bold mb-4 flex items-center text-indigo-400">
                        <Package className="mr-2"/> Items
                    </h2>
                    <div className="space-y-2">
                         {user.profileItems.length > 0 ? user.profileItems.map((item, index) => (
                            <div key={index} className="bg-gray-700 p-4 rounded-lg flex items-center justify-between">
                                <span className="font-medium text-lg">{item}</span>
                                <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded">Item</span>
                            </div>
                        )) : (
                            <p className="text-gray-400">No items collected yet. Check out the Shop!</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Inventory;