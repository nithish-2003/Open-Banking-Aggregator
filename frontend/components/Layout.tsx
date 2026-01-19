import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  User, 
  Plus, 
  Wallet,
  PieChart,
  Sun,
  Moon,
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
  Link as LinkIcon
} from 'lucide-react';
import { ScreenName } from '../../database/types';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: ScreenName;
  onNavigate: (screen: ScreenName) => void;
  title?: string;
  subtitle?: string;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onSync: () => void;
  isSyncing: boolean;
  lastSynced: Date;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentScreen, 
  onNavigate, 
  title,
  subtitle,
  isDarkMode,
  toggleTheme,
  onSync,
  isSyncing,
  lastSynced
}) => {
  const isAuthScreen = currentScreen.startsWith('onboarding') || currentScreen === 'segment_select';

  const ThemeToggle = () => (
    <button 
      onClick={toggleTheme}
      className="p-2 rounded-full text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors"
      title={isDarkMode ? "Switch to Day Mode" : "Switch to Night Mode"}
    >
      {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );

  const SyncButton = () => (
    <div className="flex items-center gap-3 mr-4">
        <div className="text-right hidden sm:block">
            <p className="text-[10px] text-gray-500 uppercase font-semibold tracking-wider">Data Freshness</p>
            <p className="text-xs text-gray-700 dark:text-gray-300 font-medium">
                {isSyncing ? 'Syncing...' : lastSynced.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
        </div>
        <button 
            onClick={onSync}
            disabled={isSyncing}
            className={`p-2 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-all ${isSyncing ? 'animate-spin' : ''}`}
            title="Sync Accounts"
        >
            <RefreshCw className="w-4 h-4" />
        </button>
    </div>
  );

  if (isAuthScreen) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-[#0B0E14] p-4 text-gray-900 dark:text-white transition-colors duration-200">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
        {children}
      </div>
    );
  }

  // Navigation Items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'consents', label: 'Consent Manager', icon: LinkIcon }, // New Consent Nav
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B0E14] text-gray-900 dark:text-white flex transition-colors duration-200">
      {/* --- Desktop Sidebar (md and up) --- */}
      <aside className="hidden md:flex flex-col w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0F1219] sticky top-0 h-screen transition-colors duration-200">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
             <Wallet className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">WealthTrack</span>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as ScreenName)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                currentScreen === item.id
                  ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-medium'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}

          {/* Separator for "Account" section */}
          <div className="pt-6 pb-2 px-4">
             <p className="text-xs font-semibold text-gray-500 dark:text-gray-600 uppercase tracking-wider">Account</p>
          </div>
          <button 
            onClick={() => onNavigate('manage')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              currentScreen === 'manage'
                ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-medium'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
             <PieChart className="w-5 h-5" />
             <span>Manage</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-gray-800 space-y-2">
           <div className="bg-green-50 dark:bg-green-900/10 p-3 rounded-lg flex items-center gap-2 mb-2">
              <ShieldCheck className="w-4 h-4 text-green-600 dark:text-green-400" />
              <span className="text-xs font-medium text-green-700 dark:text-green-400">Read-Only & Secure</span>
           </div>
           <div className="flex justify-between items-center px-4 py-2">
             <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Theme</span>
             <ThemeToggle />
           </div>
           <button 
             onClick={() => onNavigate('onboarding_phone')}
             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
           >
             <LogOut className="w-5 h-5" />
             <span>Logout</span>
           </button>
        </div>
      </aside>

      {/* --- Main Content Area --- */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Desktop Top Bar */}
        <header className="hidden md:flex items-center justify-between px-8 py-5 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0B0E14] transition-colors duration-200">
          {/* Search Bar */}
          <div className="flex-1 max-w-md mr-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500 group-focus-within:text-indigo-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search accounts, transactions... (Cmd+K)" 
                className="w-full bg-gray-50 dark:bg-[#151A23] border border-gray-200 dark:border-gray-800 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-900 dark:text-gray-300 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-gray-400 dark:placeholder-gray-600 transition-colors"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <SyncButton />
            
            <button className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-[#0B0E14]"></span>
            </button>
            <div 
              onClick={() => onNavigate('manage')}
              className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center cursor-pointer text-white shadow-md hover:shadow-lg transition-shadow"
            >
               <User className="w-4 h-4" />
            </div>
          </div>
        </header>

        {/* Mobile Header */}
        <header className="md:hidden sticky top-0 z-20 bg-white/80 dark:bg-[#0B0E14]/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 px-4 py-4 flex items-center justify-between transition-colors duration-200">
           <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
             </div>
             <span className="text-lg font-bold text-gray-900 dark:text-white">Open Account Aggregator</span>
           </div>
           <div className="flex items-center gap-3">
             <button 
                onClick={onSync}
                className={`p-2 rounded-full text-indigo-600 dark:text-indigo-400 ${isSyncing ? 'animate-spin' : ''}`}
             >
                <RefreshCw className="w-5 h-5" />
             </button>
             <ThemeToggle />
             <div 
                onClick={() => onNavigate('manage')}
                className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden border border-gray-300 dark:border-gray-600 cursor-pointer"
             >
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full" />
             </div>
           </div>
        </header>

        {/* Content Scroll Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
          <div className="max-w-6xl mx-auto animate-[fadeIn_0.3s_ease-out]">
             {title && currentScreen !== 'dashboard' && (
                <div className="mb-6">
                   <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
                   {subtitle && <p className="text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>}
                </div>
             )}
             {/* Special handling for dashboard title to show even on dashboard screen if it's Family segment */}
             {title && currentScreen === 'dashboard' && subtitle && (
                <div className="mb-6">
                   <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
                   <p className="text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
                </div>
             )}
             {children}
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-[#151A23] border-t border-gray-200 dark:border-gray-800 px-6 py-3 flex items-center justify-between z-30 transition-colors duration-200">
          <button 
             onClick={() => onNavigate('dashboard')}
             className={`flex flex-col items-center gap-1 ${currentScreen === 'dashboard' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-500'}`}
          >
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-[10px] font-medium">Dashboard</span>
          </button>
          
          <button 
            onClick={() => onNavigate('consents')}
            className={`flex flex-col items-center gap-1 ${currentScreen === 'consents' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-500'}`}
          >
            <LinkIcon className="w-6 h-6" />
            <span className="text-[10px] font-medium">Connect</span>
          </button>

          <button 
            onClick={() => onNavigate('dashboard')} // Main action usually goes to dashboard or add transaction
            className="flex items-center justify-center -mt-8 bg-indigo-600 w-12 h-12 rounded-full shadow-lg shadow-indigo-600/30 dark:shadow-indigo-900/50 text-white"
          >
            <Plus className="w-6 h-6" />
          </button>

          <button 
            onClick={() => onNavigate('reports')}
            className={`flex flex-col items-center gap-1 ${currentScreen === 'reports' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-500'}`}
          >
            <FileText className="w-6 h-6" />
            <span className="text-[10px] font-medium">Reports</span>
          </button>

          <button 
            onClick={() => onNavigate('manage')}
            className={`flex flex-col items-center gap-1 ${currentScreen === 'manage' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-500'}`}
          >
            <User className="w-6 h-6" />
            <span className="text-[10px] font-medium">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
};