import React, { useState, useEffect, useRef } from 'react';
import { ReadingPlan } from '../types';

interface ReadingSessionProps {
  plan: ReadingPlan;
  onFinish: (timeRead: number, contentSummary: string) => void;
}

const ReadingSession: React.FC<ReadingSessionProps> = ({ plan, onFinish }) => {
  const [timeElapsed, setTimeElapsed] = useState(0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      setTimeElapsed(prev => prev + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };
  
  const handleFinish = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    // Pass the book's content snippet instead of asking for a summary.
    onFinish(timeElapsed, plan.book.content || '');
  };

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <p className="text-lg md:text-xl text-gray-400 mb-2">Focus Mode</p>
      <h1 className="text-2xl md:text-4xl font-bold mb-8">Reading: {plan.book.title}</h1>
      
      <div className="font-mono text-7xl md:text-9xl text-yellow-400 mb-12">
        {formatTime(timeElapsed)}
      </div>
      
      <button 
        onClick={handleFinish}
        className="bg-red-600 hover:bg-red-500 text-white font-bold py-4 px-8 rounded-full transition-colors text-xl shadow-lg"
      >
        Finish Session
      </button>
      <p className="mt-4 text-sm text-gray-500">Note: App blocking is a mobile-native feature. <br/>This focus mode is the web-based equivalent.</p>
    </div>
  );
};

export default ReadingSession;