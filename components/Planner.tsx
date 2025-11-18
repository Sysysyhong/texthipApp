
import React, { useState, useEffect } from 'react';
import { ReadingPlan, Book } from '../types';
import { DUMMY_BOOKS } from '../constants';
import { getBookRecommendations } from '../services/geminiService';
import { PlusCircle, Search, Zap } from 'lucide-react';

interface PlannerProps {
  onStartReading: (plan: ReadingPlan) => void;
}

const BookCard: React.FC<{ book: Book; onSelect: (book: Book) => void; }> = ({ book, onSelect }) => (
    <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center text-center cursor-pointer hover:bg-gray-700 transition-colors" onClick={() => onSelect(book)}>
        <img src={book.coverImage} alt={book.title} className="w-24 h-36 object-cover rounded-md mb-4 shadow-lg"/>
        <h3 className="font-bold text-sm">{book.title}</h3>
        <p className="text-xs text-gray-400">{book.author}</p>
    </div>
);

const CreatePlanModal: React.FC<{ book: Book; onStartReading: (plan: ReadingPlan) => void; onClose: () => void; }> = ({ book, onStartReading, onClose }) => {
    const [goalValue, setGoalValue] = useState(30);

    const handleStart = () => {
        const newPlan: ReadingPlan = {
            id: `plan_${Date.now()}`,
            book,
            goalType: 'time',
            goalValue,
            isRecurring: false,
        };
        onStartReading(newPlan);
    };
    
    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-800 p-6 rounded-lg w-full max-w-md shadow-2xl border border-gray-700">
                <h2 className="text-xl font-bold mb-4 text-indigo-400">Set Your Goal for</h2>
                <p className="text-lg font-semibold mb-6">{book.title}</p>
                <div className="mb-6">
                    <label htmlFor="time-goal" className="block mb-2 text-sm font-medium text-gray-300">Reading Time (minutes)</label>
                    <input 
                        type="number" 
                        id="time-goal"
                        value={goalValue}
                        onChange={(e) => setGoalValue(Math.max(1, parseInt(e.target.value, 10)))}
                        className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-full p-2.5"
                    />
                </div>
                <div className="flex justify-end space-x-4">
                    <button onClick={onClose} className="py-2 px-4 rounded-lg text-gray-300 hover:bg-gray-700">Cancel</button>
                    <button onClick={handleStart} className="py-2 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-bold">Start Reading</button>
                </div>
            </div>
        </div>
    );
};

const Planner: React.FC<PlannerProps> = ({ onStartReading }) => {
    const [myBooks, setMyBooks] = useState<Book[]>(DUMMY_BOOKS);
    const [recommendations, setRecommendations] = useState<Book[]>([]);
    const [isLoadingRecs, setIsLoadingRecs] = useState(false);
    const [selectedBook, setSelectedBook] = useState<Book | null>(null);

    const handleGetRecommendations = async () => {
        setIsLoadingRecs(true);
        const readingHistory = myBooks.map(b => b.title);
        const recs = await getBookRecommendations(readingHistory);
        setRecommendations(recs);
        setIsLoadingRecs(false);
    };

    return (
        <div className="space-y-8">
            {selectedBook && <CreatePlanModal book={selectedBook} onStartReading={onStartReading} onClose={() => setSelectedBook(null)} />}
            <div>
                <h1 className="text-3xl font-bold mb-4">My Library</h1>
                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {myBooks.map(book => <BookCard key={book.id} book={book} onSelect={setSelectedBook} />)}
                    <div className="bg-gray-800/50 border-2 border-dashed border-gray-600 rounded-lg flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-700 transition-colors">
                        <PlusCircle className="w-10 h-10 text-gray-500 mb-2"/>
                        <p className="text-sm font-semibold">Add a book</p>
                    </div>
                 </div>
            </div>

            <div>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold">Discover New Books</h2>
                    <button onClick={handleGetRecommendations} disabled={isLoadingRecs} className="flex items-center bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold py-2 px-4 rounded-lg transition-colors disabled:opacity-50">
                        <Zap className="w-5 h-5 mr-2" />
                        {isLoadingRecs ? 'Thinking...' : 'Get AI Recommendations'}
                    </button>
                </div>
                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {isLoadingRecs && Array(3).fill(0).map((_, i) => (
                        <div key={i} className="bg-gray-800 p-4 rounded-lg animate-pulse">
                            <div className="w-24 h-36 bg-gray-700 rounded-md mb-4 mx-auto"></div>
                            <div className="h-4 bg-gray-700 rounded w-3/4 mx-auto mb-2"></div>
                            <div className="h-3 bg-gray-700 rounded w-1/2 mx-auto"></div>
                        </div>
                    ))}
                    {!isLoadingRecs && recommendations.map(book => <BookCard key={book.id} book={book} onSelect={setSelectedBook} />)}
                 </div>
                 {!isLoadingRecs && recommendations.length === 0 && (
                     <p className="text-gray-400 text-center py-8">Click the button to get personalized book recommendations!</p>
                 )}
            </div>
        </div>
    );
};

export default Planner;
