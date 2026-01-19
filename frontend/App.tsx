
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Onboarding } from './screens/Onboarding';
import { Dashboard } from './screens/Dashboard';
import { Segments } from './screens/Segments';
import { Details } from './screens/Details';
import { ConsentManager } from './screens/ConsentManager';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { ScreenName, UserSegment } from '../database/types';

function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('onboarding_phone');
  const [userSegment, setUserSegment] = useState<UserSegment>(() => {
    const savedSegment = localStorage.getItem('userSegment');
    return (savedSegment as UserSegment) || 'pro';
  }); // Default to Pro
  
  // Save user segment to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('userSegment', userSegment);
  }, [userSegment]);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : true; // default to dark mode
  });
  
  // -- New Global States for Features --
  const [lastSynced, setLastSynced] = useState<Date>(new Date());
  const [isSyncing, setIsSyncing] = useState(false);
  const [familyFilter, setFamilyFilter] = useState<'all' | 'self' | 'spouse'>(() => {
    const savedFilter = localStorage.getItem('familyFilter');
    return (savedFilter as 'all' | 'self' | 'spouse') || 'all';
  });

  // Save family filter to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('familyFilter', familyFilter);
  }, [familyFilter]);

  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Simulation of Sync Functionality
  const handleSync = () => {
    setIsSyncing(true);
    // Simulate network request
    setTimeout(() => {
      setLastSynced(new Date());
      setIsSyncing(false);
    }, 2000);
  };

  const getHeaderInfo = () => {
    if (userSegment === 'family') {
      if (['dashboard', 'documents', 'retirement', 'claims', 'alerts', 'insurance', 'investments', 'loans', 'accounts'].includes(currentScreen)) {
         return { title: 'Family Finances', subtitle: `Managing ${familyFilter === 'all' ? '4 family members' : familyFilter === 'self' ? 'Rahul Kumar (You)' : 'Priya Kumar'}` };
      }
    }
    
    // Default logic
    switch(currentScreen) {
      case 'accounts': return { title: 'Accounts' };
      case 'transactions': return { title: 'Transactions' };
      case 'cards': return { title: 'Credit Cards' };
      case 'investments': return { title: 'Investments' };
      case 'loans': return { title: 'Loans' };
      case 'insurance': return { title: 'Insurance' };
      case 'goals': return { title: 'Goals & SIPs' };
      case 'insights': return { title: 'Insights' };
      case 'split_bills': return { title: 'Split Bills' };
      case 'deals': return { title: 'Student Deals' };
      case 'rewards': return { title: 'Rewards' };
      // New screens
      case 'reports': return { title: 'Financial Reports', subtitle: 'Detailed analysis of your wealth' };
      case 'settings': return { title: 'Settings', subtitle: 'Manage your app preferences' };
      case 'manage': return { title: 'Manage Account', subtitle: 'Profile and security settings' };
      case 'consents': return { title: 'Consent Manager', subtitle: 'Manage your data connections' };
      default: return { title: 'WealthTrack' };
    }
  };

  const { title, subtitle } = getHeaderInfo();

  const renderScreen = () => {
    if (currentScreen.startsWith('onboarding')) {
      return <Onboarding step={currentScreen} onNavigate={setCurrentScreen} />;
    }
    
    if (currentScreen === 'segment_select') {
      return <Segments onNavigate={setCurrentScreen} setSegment={setUserSegment} currentSegment={userSegment} />;
    }

    if (currentScreen === 'dashboard') {
      return (
        <Dashboard 
            onNavigate={setCurrentScreen} 
            segment={userSegment}
            familyFilter={familyFilter}
            setFamilyFilter={setFamilyFilter}
            isSyncing={isSyncing}
            lastSynced={lastSynced}
        />
      );
    }

    if (currentScreen === 'consents') {
        return <ConsentManager onNavigate={setCurrentScreen} />;
    }

    return (
        <Details 
            screen={currentScreen} 
            onNavigate={setCurrentScreen} 
            segment={userSegment} 
        />
    );
  };

  return (
    <CurrencyProvider>
      <Layout 
        currentScreen={currentScreen} 
        onNavigate={setCurrentScreen}
        title={title}
        subtitle={subtitle}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        onSync={handleSync}
        isSyncing={isSyncing}
        lastSynced={lastSynced}
      >
        {renderScreen()}
      </Layout>
    </CurrencyProvider>
  );
}

export default App;
