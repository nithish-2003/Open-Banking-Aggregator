
import React from 'react';
import { Card } from '../components/Card';
import { useCurrency } from '../contexts/CurrencyContext';
import { 
  LayoutGrid, 
  FileText, 
  TrendingUp, 
  Home, 
  CreditCard, 
  Shield, 
  Target, 
  PieChart, 
  ChevronRight,
  Wallet,
  PiggyBank,
  Receipt,
  Tag,
  Users,
  Gift,
  Bell,
  Heart,
  Calculator,
  CheckCircle,
  AlertTriangle,
  Lock,
  Link as LinkIcon
} from 'lucide-react';
import { ScreenName, UserSegment, Transaction, BankAccount as BankAccountType, CreditCard as CreditCardType, Loan as LoanType } from '../../database/types';
import { AdvancedInsights } from '../src/components/AdvancedInsights';

interface DashboardProps {
  onNavigate: (screen: ScreenName) => void;
  segment: UserSegment;
  familyFilter?: 'all' | 'self' | 'spouse';
  setFamilyFilter?: (filter: 'all' | 'self' | 'spouse') => void;
  isSyncing?: boolean;
  lastSynced?: Date;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
    onNavigate, 
    segment, 
    familyFilter = 'all', 
    setFamilyFilter,
    isSyncing,
}) => {
  
  const { formatAmount } = useCurrency();
  
  // Convert hardcoded INR values to actual numbers for formatting
  const familyNetWorthValues = {
    self: 8450000,
    spouse: 3220000,
    all: 12450000
  };
  
  const familyInvestmentValues = {
    self: 2840000,
    spouse: 1210000,
    all: 4560000
  };
  
  const familyLoanValues = {
    self: 2450000,
    spouse: 350000,
    all: 2800000
  };
  
  const emergencyFundValue = 850000;
  
  // Student view values
  const studentValues = {
    wallet: 5420,
    savings: 12300,
    microInvest: 2100,
    totalBalance: 19820,
    safeToSpend: 17320,
    billsDue: 2000,
    savingsAllocated: 500
  };
  
  // Pro view values
  const proValues = {
    netWorth: 1245000,
    totalInvested: 850000,
    outstandingLoans: 320000,
    emiAmount: 12500,
    returns: 48000
  };
  
  // Reusable Data Health Widget
  const DataHealthWidget = () => (
    <div className="bg-white dark:bg-[#151A23] rounded-2xl border border-gray-200 dark:border-gray-800 p-4 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
           <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white">Financial Visibility</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">Connected via Account Aggregator</p>
           </div>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
           <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 dark:bg-green-500/10 rounded-lg border border-green-100 dark:border-green-500/20">
              <CheckCircle className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
              <span className="text-xs font-medium text-green-700 dark:text-green-300">Verified Data</span>
           </div>
           <button onClick={() => onNavigate('consents')} className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-xs font-medium text-indigo-600 dark:text-indigo-400 transition-colors ml-auto md:ml-0">
               Manage Consents <ChevronRight className="w-3 h-3" />
           </button>
        </div>
    </div>
  );

  // Helper for source badges
  const SourceBadge = ({ source }: { source?: 'AA' | 'MANUAL' }) => {
     if (!source) return null;
     return source === 'AA' ? (
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 ml-2" title="Verified by Account Aggregator">
           <LinkIcon className="w-2.5 h-2.5" /> AA
        </span>
     ) : (
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-gray-100 dark:bg-gray-800 text-gray-500 ml-2" title="Manually Entered">
           <FileText className="w-2.5 h-2.5" /> Manual
        </span>
     );
  };

  const TrustFooter = () => (
     <div className="mt-12 py-6 border-t border-gray-200 dark:border-gray-800 text-center">
        <div className="flex justify-center items-center gap-2 mb-2 text-gray-400 dark:text-gray-500">
           <Lock className="w-4 h-4" />
           <span className="text-xs font-medium uppercase tracking-wider">Bank Grade Security</span>
        </div>
        <p className="text-xs text-gray-400 max-w-lg mx-auto">
           Open Account Aggregator operates as a regulated Financial Information User (FIU). We never store your banking credentials. 
           All data access is read-only and consent-driven.
        </p>
     </div>
  );

  // --- Family View Configuration ---
  if (segment === 'family') {
    // Dynamic Data Simulation based on filter
    const getNetWorth = () => {
        const value = familyNetWorthValues[familyFilter];
        return formatAmount(value, { compact: true });
    };

    const getInvestments = () => {
        const value = familyInvestmentValues[familyFilter];
        return formatAmount(value, { compact: true });
    };
    
    const getLoans = () => {
        const value = familyLoanValues[familyFilter];
        return formatAmount(value, { compact: true });
    };

    const familyMenuItems = [
      { icon: Users, label: 'Family Accounts', screen: 'accounts', value: familyFilter === 'all' ? '4 members' : (familyFilter === 'self' ? '3 accounts' : '2 accounts'), color: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400' },
      { icon: Shield, label: 'Insurance Vault', screen: 'insurance', value: familyFilter === 'all' ? '8 policies' : (familyFilter === 'self' ? '3 policies' : '2 policies'), color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400' },
      { icon: TrendingUp, label: 'Investments', screen: 'investments', value: getInvestments(), color: 'bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400' },
      { icon: Home, label: 'Loans', screen: 'loans', value: getLoans(), color: 'bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400' },
      { icon: FileText, label: 'Document Vault', screen: 'documents', value: '12 documents', color: 'bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400' },
      { icon: Calculator, label: 'Retirement Plan', screen: 'retirement', value: 'On track', color: 'bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400' },
      { icon: Heart, label: 'Health & Claims', screen: 'claims', value: '2 active claims', color: 'bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400' },
      { icon: Bell, label: 'Alerts', screen: 'alerts', value: '3 upcoming', color: 'bg-yellow-500/10 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400' },
    ] as const;

    return (
      <div className="space-y-6">
        <DataHealthWidget />
        
        {/* Family Filter Toggle */}
        <div className="flex justify-center md:justify-start">
            <div className="bg-gray-100 dark:bg-[#151A23] p-1 rounded-xl flex gap-1 border border-gray-200 dark:border-gray-800">
                <button 
                    onClick={() => setFamilyFilter?.('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${familyFilter === 'all' ? 'bg-white dark:bg-gray-800 text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'}`}
                >
                   All Family
                </button>
                <button 
                    onClick={() => setFamilyFilter?.('self')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${familyFilter === 'self' ? 'bg-white dark:bg-gray-800 text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'}`}
                >
                   Me Only
                </button>
                <button 
                    onClick={() => setFamilyFilter?.('spouse')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${familyFilter === 'spouse' ? 'bg-white dark:bg-gray-800 text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'}`}
                >
                   Spouse
                </button>
            </div>
        </div>

        {/* Family Hero Section - 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <Card className={`flex flex-col justify-center h-[140px] transition-all duration-300 ${isSyncing ? 'opacity-70' : ''}`}>
             <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{familyFilter === 'all' ? 'Family Net Worth' : (familyFilter === 'self' ? 'My Net Worth' : 'Spouse Net Worth')}</p>
             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-2 transition-all">{getNetWorth()}</h2>
          </Card>

          <Card className="flex flex-col justify-center h-[140px]">
             <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Emergency Fund</p>
             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mt-2">{formatAmount(emergencyFundValue, { compact: true })}</h2>
             <p className="text-xs text-green-600 dark:text-green-400 mt-2">6 months covered</p>
          </Card>

          <Card className="flex flex-col justify-center h-[140px]">
             <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Next Renewal</p>
             <h2 className="text-lg font-bold text-gray-900 dark:text-white mt-1">Health Insurance</h2>
             <p className="text-xs text-orange-600 dark:text-orange-400 mt-2">Due in 30 days</p>
          </Card>
        </div>

        {/* Family Feature Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {familyMenuItems.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => onNavigate(item.screen as ScreenName)}
              className="bg-white dark:bg-[#151A23] hover:bg-gray-50 dark:hover:bg-[#1E2430] border border-gray-200 dark:border-gray-800 rounded-2xl p-4 cursor-pointer transition-all duration-200 flex flex-col justify-between h-[140px] group"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                 <h4 className="text-gray-900 dark:text-white font-semibold text-sm">{item.label}</h4>
                 <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
        
        <TrustFooter />
      </div>
    );
  }

  // --- Student View Configuration ---
  if (segment === 'student') {
    const studentMenuItems = [
      { icon: Wallet, label: 'Wallet & UPI', screen: 'accounts', value: '₹5,420', color: 'bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400' },
      { icon: PiggyBank, label: 'Savings Jars', screen: 'goals', value: '₹12,300', color: 'bg-yellow-500/10 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400' },
      { icon: Receipt, label: 'Transactions', screen: 'transactions', value: '156 this month', color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400' },
      { icon: Tag, label: 'Student Deals', screen: 'deals', value: '24 active', color: 'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400' },
      { icon: Users, label: 'Split Bills', screen: 'split_bills', value: '3 pending', color: 'bg-teal-500/10 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400' },
      { icon: TrendingUp, label: 'Micro-Invest', screen: 'investments', value: '₹2,100', color: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400' },
      { icon: Gift, label: 'Rewards', screen: 'rewards', value: '850 points', color: 'bg-pink-500/10 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400' },
    ] as const;

    return (
      <div className="space-y-6">
        <DataHealthWidget />
        
        {/* Student Hero Section with Safe-to-Spend */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 relative overflow-hidden bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl shadow-lg p-6 flex flex-col justify-between h-[180px]">
                {/* Decorative circles */}
                <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-[-20px] left-[-20px] w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
                
                <div className="relative z-10">
                    <p className="text-orange-50 text-sm font-medium opacity-90">Total Balance</p>
                    <div className="flex items-center">
                        <h2 className="text-4xl font-bold text-white mt-1">₹19,820</h2>
                        <span className="ml-3 bg-white/20 px-2 py-0.5 rounded text-xs text-white font-medium backdrop-blur-sm">Live via AA</span>
                    </div>
                </div>
                
                <div className="relative z-10 flex gap-2">
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                        </svg>
                        <span className="text-white text-xs font-semibold">7-day streak!</span>
                    </div>
                </div>
            </div>

            {/* Safe to Spend Card - New Feature */}
            <Card className="h-[180px] flex flex-col justify-center bg-green-50 dark:bg-green-500/5 border-green-100 dark:border-green-500/20">
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-600" /> Safe to Spend
                </p>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">₹17,320</h2>
                <div className="mt-4 space-y-1">
                    <div className="flex justify-between text-xs text-gray-500">
                        <span>Total</span> <span>₹19,820</span>
                    </div>
                    <div className="flex justify-between text-xs text-red-500">
                        <span>Bills due</span> <span>- ₹2,000</span>
                    </div>
                    <div className="flex justify-between text-xs text-orange-500">
                        <span>Savings</span> <span>- ₹500</span>
                    </div>
                </div>
            </Card>
        </div>

        {/* Student Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {studentMenuItems.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => onNavigate(item.screen as ScreenName)}
              className="bg-white dark:bg-[#151A23] hover:bg-gray-50 dark:hover:bg-[#1E2430] border border-gray-200 dark:border-gray-800 rounded-2xl p-4 cursor-pointer transition-all duration-200 flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                   <h4 className="text-gray-900 dark:text-white font-semibold">{item.label}</h4>
                   <p className="text-sm font-bold text-gray-700 dark:text-gray-300 mt-0.5">{item.value}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          ))}
        </div>
        
        <TrustFooter />
      </div>
    );
  }

  // --- Pro View Configuration (Default) ---
  const menuItems = [
    { icon: LayoutGrid, label: 'Accounts', screen: 'accounts', color: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400' },
    { icon: FileText, label: 'Transactions', screen: 'transactions', color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400' },
    { icon: TrendingUp, label: 'Investments', screen: 'investments', color: 'bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400' },
    { icon: Home, label: 'Loans', screen: 'loans', color: 'bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400' },
    { icon: CreditCard, label: 'Credit Cards', screen: 'cards', color: 'bg-pink-500/10 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400' },
    { icon: Shield, label: 'Insurance', screen: 'insurance', color: 'bg-teal-500/10 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400' },
    { icon: Target, label: 'Goals & SIPs', screen: 'goals', color: 'bg-yellow-500/10 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400' },
    { icon: PieChart, label: 'Insights', screen: 'insights', color: 'bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400' },
  ] as const;

  return (
    <div className="space-y-6">
      <DataHealthWidget />

      {/* Top Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Net Worth Card - Large */}
        <div className="md:col-span-2 relative overflow-hidden bg-white dark:bg-[#151A23] rounded-2xl border border-gray-200 dark:border-gray-800 p-6 flex flex-col justify-between h-[220px] transition-colors duration-200">
          {/* Background Gradient Effect */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 dark:bg-indigo-500/10 blur-[80px] rounded-full pointer-events-none"></div>

          <div className="relative z-10 flex justify-between items-start">
             <div>
                <div className="flex items-center gap-2">
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Net Worth</p>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">₹12,45,000</h2>
                <div className="flex items-center gap-1 mt-2">
                   <span className="text-green-600 dark:text-green-400 text-sm font-semibold">+15.3%</span>
                   <span className="text-gray-500 text-xs">from last month</span>
                </div>
             </div>
             <button className="bg-gray-100 dark:bg-[#1E293B] hover:bg-gray-200 dark:hover:bg-[#2A3650] text-green-600 dark:text-green-400 text-xs font-medium px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors">
                <TrendingUp className="w-3 h-3" /> Summary
             </button>
          </div>

          {/* Chart Graphic (SVG) */}
          <div className="relative h-24 mt-4 w-full">
             <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
               <defs>
                 <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                   <stop offset="0%" stopColor="#6366F1" stopOpacity="0.3" />
                   <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                 </linearGradient>
               </defs>
               <path d="M0,80 C50,80 80,50 120,60 S200,20 250,30 S350,0 400,20 V100 H0 Z" fill="url(#chartGradient)" />
               <path d="M0,80 C50,80 80,50 120,60 S200,20 250,30 S350,0 400,20" fill="none" stroke="#6366F1" strokeWidth="3" strokeLinecap="round" />
               <circle cx="250" cy="30" r="4" fill="#fff" stroke="#6366F1" strokeWidth="2" />
             </svg>
          </div>
        </div>

        {/* Total Invested */}
        <Card className="flex flex-col justify-between h-[220px]">
          <div>
            <div className="flex justify-between items-start">
               <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Total Invested</p>
               <SourceBadge source="AA" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">₹8,50,000</h2>
            <div className="flex items-center gap-1 mt-2">
                <span className="text-green-600 dark:text-green-400 text-sm font-semibold">+₹48,000</span>
                <span className="text-gray-500 text-xs">returns</span>
            </div>
          </div>
          <button onClick={() => onNavigate('investments')} className="flex items-center text-indigo-600 dark:text-indigo-400 text-sm font-medium hover:text-indigo-700 dark:hover:text-indigo-300">
            Total Invests <ChevronRight className="w-4 h-4" />
          </button>
        </Card>

        {/* Outstanding Loans */}
        <Card className="flex flex-col justify-between h-[220px]">
          <div>
            <div className="flex justify-between items-start">
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Outstanding Loans</p>
                <div className="flex">
                    <SourceBadge source="AA" />
                    <SourceBadge source="MANUAL" />
                </div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">₹3,20,000</h2>
            <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
               Next EMI: <span className="text-gray-900 dark:text-gray-200">₹12,500</span>
            </div>
          </div>
          <button onClick={() => onNavigate('loans')} className="flex items-center text-indigo-600 dark:text-indigo-400 text-sm font-medium hover:text-indigo-700 dark:hover:text-indigo-300">
             Changing Loans <ChevronRight className="w-4 h-4" />
          </button>
        </Card>
      </div>

      {/* Quick Actions Grid */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {menuItems.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => onNavigate(item.screen as ScreenName)}
              className="group bg-white dark:bg-[#151A23] hover:bg-gray-50 dark:hover:bg-[#1E2430] border border-gray-200 dark:border-gray-800 rounded-2xl p-4 cursor-pointer transition-all duration-200"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.color} group-hover:scale-110 transition-transform`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h4 className="text-gray-700 dark:text-gray-200 font-medium">{item.label}</h4>
            </div>
          ))}
        </div>
      </div>
      
      <AdvancedInsights 
        accounts={[]}
        cards={[]}
        loans={[]}
        transactions={[]}
        monthlyIncome={150000}
        monthlyExpenses={85000}
        segment={segment}
      />
      
      <TrustFooter />
    </div>
  );
};
