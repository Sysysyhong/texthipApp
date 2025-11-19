
import React, { useState, useCallback } from 'react';
import { User, ReadingPlan, View } from './types';
import Dashboard from './components/Dashboard';
import Planner from './components/Planner';
import Ranking from './components/Ranking';
import Shop from './components/Shop';
import Profile from './components/Profile';
import ReadingSession from './components/ReadingSession';
import QuizPage from './components/QuizPage';
import Inventory from './components/Inventory';
import { DUMMY_USERS, DUMMY_SHOP_ITEMS } from './constants';
import { Flame, BookOpen, BarChart3, Store, User as UserIcon } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User>(DUMMY_USERS[0]);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [activePlan, setActivePlan] = useState<ReadingPlan | null>(null);
  const [sessionDataForQuiz, setSessionDataForQuiz] = useState<{
    timeRead: number;
    contentSummary: string;
    bookTitle: string;
  } | null>(null);

  const navigateTo = useCallback((view: View) => {
    setCurrentView(view);
  }, []);

  const startReadingSession = useCallback((plan: ReadingPlan) => {
    setActivePlan(plan);
    setCurrentView('reading');
  }, []);

  const finishReadingSession = useCallback((timeRead: number, contentSummary: string) => {
    if (!activePlan) return;
    
    setSessionDataForQuiz({
        timeRead,
        contentSummary,
        bookTitle: activePlan.book.title,
    });
    
    setActivePlan(null);
    setCurrentView('quiz');
  }, [activePlan]);

  const completeQuizAndSession = useCallback((bonus: { bonusPoints: number, bonusMileage: number }) => {
    if (!sessionDataForQuiz) return;
    const { timeRead } = sessionDataForQuiz;

    const pointsEarned = Math.floor(timeRead / 60 * 10); // 10 points per minute
    const mileageEarned = Math.floor(timeRead / 60 * 2); // 2 mileage per minute

    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    let newStreak = currentUser.currentStreak;
    if (currentUser.lastReadDate !== today) {
        if (currentUser.lastReadDate === yesterday) {
            newStreak += 1;
        } else {
            newStreak = 1;
        }
    }

    const streakMultiplier = newStreak > 1 ? 1.0 + (newStreak - 1) * 0.1 : 1.0;
    const finalPoints = Math.round(pointsEarned * streakMultiplier);
    const totalPoints = finalPoints + bonus.bonusPoints;
    const totalMileage = mileageEarned + bonus.bonusMileage;

    setCurrentUser(prevUser => {
        let newExp = prevUser.exp + totalPoints;
        let newLevel = prevUser.level;
        let newExpToNext = prevUser.expToNextLevel;

        while (newExp >= newExpToNext) {
            newExp -= newExpToNext;
            newLevel++;
            newExpToNext = Math.floor(newExpToNext * 1.5);
        }

        return {
            ...prevUser,
            rankPoints: prevUser.rankPoints + totalPoints,
            mileage: prevUser.mileage + totalMileage,
            exp: newExp,
            level: newLevel,
            expToNextLevel: newExpToNext,
            currentStreak: newStreak,
            lastReadDate: today,
            totalReadingTime: (prevUser.totalReadingTime || 0) + timeRead,
        };
    });
    
    setSessionDataForQuiz(null);
    setCurrentView('dashboard');
  }, [sessionDataForQuiz, currentUser]);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard user={currentUser} onStartReading={startReadingSession} navigateTo={navigateTo} />;
      case 'planner':
        return <Planner onStartReading={startReadingSession} />;
      case 'ranking':
        return <Ranking currentUser={currentUser} allUsers={[...DUMMY_USERS].sort((a, b) => b.rankPoints - a.rankPoints)} />;
      case 'shop':
        return <Shop user={currentUser} setUser={setCurrentUser} items={DUMMY_SHOP_ITEMS} />;
      case 'profile':
        return <Profile user={currentUser} />;
      case 'reading':
        return activePlan && <ReadingSession plan={activePlan} onFinish={finishReadingSession} />;
      case 'quiz':
        return sessionDataForQuiz && (
            <QuizPage 
                bookTitle={sessionDataForQuiz.bookTitle}
                contentSummary={sessionDataForQuiz.contentSummary}
                onComplete={completeQuizAndSession}
            />
        );
      case 'inventory':
        return <Inventory user={currentUser} />;
      default:
        return <Dashboard user={currentUser} onStartReading={startReadingSession} navigateTo={navigateTo} />;
    }
  };
  
  const navItems = [
    { view: 'dashboard', icon: Flame, label: 'Dashboard' },
    { view: 'planner', icon: BookOpen, label: 'Planner' },
    { view: 'ranking', icon: BarChart3, label: 'Ranking' },
    { view: 'shop', icon: Store, label: 'Shop' },
    { view: 'profile', icon: UserIcon, label: 'Profile' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col md:flex-row">
      <nav className="bg-gray-900 md:bg-gray-800/50 backdrop-blur-sm border-b md:border-b-0 md:border-r border-gray-700 p-2 md:p-4 fixed bottom-0 left-0 right-0 md:relative md:w-20 lg:w-64 z-50">
        <div className="flex md:flex-col justify-around md:justify-start md:space-y-4">
          <div className="hidden lg:flex items-center mb-8">
            <h1 className="text-2xl font-bold text-indigo-400">TEXTHIP</h1>
          </div>
          {navItems.map(item => (
             <button
              key={item.view}
              onClick={() => navigateTo(item.view as View)}
              className={`flex items-center justify-center lg:justify-start p-3 rounded-lg transition-colors duration-200 w-12 h-12 md:w-full ${currentView === item.view ? 'bg-indigo-500 text-white' : 'hover:bg-gray-700'}`}
              aria-label={item.label}
            >
              <item.icon className="w-6 h-6 lg:mr-4" />
              <span className="hidden lg:inline">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
      <main className="flex-1 p-4 pb-24 md:pb-4 md:p-8 overflow-y-auto">
        {renderView()}
      </main>
    </div>
  );
};

export default App;