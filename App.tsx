
import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from './contexts/AppContext';
import BottomNav from './components/layout/BottomNav';
import Onboarding from './components/Onboarding';
import HomePage from './components/pages/HomePage';
import SearchPage from './components/pages/SearchPage';
import DiaryPage from './components/pages/DiaryPage';
import PlanPage from './components/pages/PlanPage';
import ProfilePage from './components/pages/ProfilePage';
import { Home, Search, BookOpen, User, Bot } from 'lucide-react';
import { useLocalization } from './hooks/useLocalization';


const App: React.FC = () => {
  const context = useContext(AppContext);
  const [activePage, setActivePage] = useState('home');
  const t = useLocalization();

  useEffect(() => {
    if (context?.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [context?.theme]);
  
  if (!context) return null;

  const { userProfile } = context;

  if (!userProfile) {
    return <Onboarding />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage setActivePage={setActivePage} />;
      case 'search':
        return <SearchPage />;
      case 'diary':
        return <DiaryPage />;
      case 'plan':
        return <PlanPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage setActivePage={setActivePage} />;
    }
  };

  const navItems = [
    { id: 'home', label: t('navHome'), icon: Home },
    { id: 'search', label: t('navSearch'), icon: Search },
    { id: 'diary', label: t('navDiary'), icon: BookOpen },
    { id: 'plan', label: t('navPlan'), icon: Bot },
    { id: 'profile', label: t('navProfile'), icon: User },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen font-sans">
      <div className="container mx-auto max-w-lg min-h-screen flex flex-col">
        <main className="flex-grow p-4 pb-24">
          {renderPage()}
        </main>
        <BottomNav items={navItems} activePage={activePage} setActivePage={setActivePage} />
      </div>
    </div>
  );
};

export default App;
