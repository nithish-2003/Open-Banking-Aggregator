
import React, { useMemo } from 'react';
// Import UI Components used within the Dashboard
import { Card } from '../../components/Card';
import { InsightCard } from '../components/InsightCard'; // Component for displaying individual insights
import { generateInsights } from '../../../backend/core/financialEngine'; // Logic for calculating financial health

// Import Icons from Lucide React library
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
  Link as LinkIcon,
  Activity
} from 'lucide-react';

// Import Types and Constants for type safety and mock data
import { ScreenName, UserSegment } from '../../../database/types';
import { ACCOUNTS, LOANS, CARDS, FAMILY_MEMBERS } from '../../../database/constants'; 

// --- Interface Definition ---
// Defines the props accepted by the Dashboard component
interface DashboardProps {
  onNavigate: (screen: ScreenName) => void; // Function to handle screen navigation
  segment: UserSegment;                     // Current user segment (pro, student, family)
  familyFilter?: 'all' | 'self' | 'spouse'; // State for filtering family view data
  setFamilyFilter?: (filter: 'all' | 'self' | 'spouse') => void; // Setter for family filter
  isSyncing?: boolean;                      // Boolean indicating if data is currently syncing
  lastSynced?: Date;                        // Date object for the last successful sync
}

// --- Main Dashboard Component ---
export const Dashboard: React.FC<DashboardProps> = ({ 
    onNavigate, 
    segment, 
    familyFilter = 'all', 
    setFamilyFilter,
    isSyncing,
}) => {

  // --- FINANCIAL ENGINE INTEGRATION ---
  // Memoize the insight generation to avoid expensive recalculations on every render.
  // In a real application, income and expense would be dynamic based on transaction history.
  const engineResults = useMemo(() => {
    const monthlyIncome = 85000; 
    const monthlyExpense = 45000;
    
    // Pass raw data to the engine to get calculated insights and health score
    return generateInsights(ACCOUNTS, LOANS, CARDS, monthlyIncome, monthlyExpense);
  }, []);

  // Extract insights array and health object from the engine results
  const { insights, health } = engineResults;

  // --- WIDGET COMPONENTS ---

  // 1. Financial Health Status Widget
  // Displays the overall calculated health score (0-100) and a status label.
  const FinancialHealthStatusWidget = () => {
    // Initialize default styling variables
    let color = 'text-gray-500';
    let label = 'Unknown';
    let icon = Activity;

    // Determine status color and label based on the health status from the engine
    if (health.status === 'HEALTHY') {
        color = 'text-green-600 dark:text-green-400';
        label = 'Healthy';
        icon = CheckCircle;
    } else if (health.status === 'CAUTION') {
        color = 'text-orange-500';
        label = 'Needs Attention';
        icon = AlertTriangle;
    } else if (health.status === 'AT_RISK') {
        color = 'text-red-500';
        label = 'At Risk';
        icon = Shield;
    }

    const Icon = icon;

    return (
      <div className="bg-white dark:bg-[#151A23] rounded-2xl border border-gray-200 dark:border-gray-800 p-6 mb-6 flex items-center justify-between shadow-sm">
         {/* Left Side: Status Text and Driver */}
         <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">Financial Health Status</p>
            <div className="flex items-center gap-2">
                <h2 className={`text-2xl font-bold ${color}`}>{label}</h2>
                <Icon className={`w-6 h-6 ${color}`} />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Driver: <span className="font-medium text-gray-900 dark:text-gray-200">{health.mainDriver}</span>
            </p>
         </div>
         {/* Right Side: Large Score Display (Hidden on mobile) */}
         <div className="text-right hidden md:block">
            <div className="text-3xl font-black text-gray-200 dark:text-gray-800">{health.score}/100</div>
         </div>
      </div>
    );
  };

  // 2. Data Health Widget
  // Displays the connection status of the Account Aggregator with a dynamic percentage chart.
  const DataHealthWidget = () => {
    // Dynamic calculation logic for connected accounts
    const connectedAccounts = 8;
    const totalAccounts = 10;
    // Calculate percentage integer (e.g., 80)
    const percentage = Math.round((connectedAccounts / totalAccounts) * 100);
    
    // SVG Circle Calculations for the stroke dash
    // Radius (r) = 20
    // Circumference = 2 * PI * r = 2 * 3.14159 * 20 ≈ 125.6
    const circumference = 125.6;
    // Offset determines how much of the stroke is visible. 
    // Full offset = empty circle. 0 offset = full circle.
    // Logic: Circumference - (Percent / 100 * Circumference)
    const offset = circumference - (percentage / 100) * circumference;

    return (
      <div className="bg-white dark:bg-[#151A23] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 mb-6 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Left Section: Circular Chart and Main Title */}
            <div className="flex items-center gap-4 w-full md:w-auto">
               {/* Circular Percentage Chart Container */}
               <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                 {/* SVG Container rotated -90deg so stroke starts at top (12 o'clock) */}
                 <svg className="w-full h-full transform -rotate-90">
                    {/* Background Circle (Gray track) */}
                    <circle 
                        cx="24" 
                        cy="24" 
                        r="20" 
                        stroke="currentColor" 
                        strokeWidth="4" 
                        fill="transparent" 
                        className="text-gray-100 dark:text-gray-800" 
                    />
                    {/* Progress Circle (Colored Indicator) */}
                    <circle 
                        cx="24" 
                        cy="24" 
                        r="20" 
                        stroke="currentColor" 
                        strokeWidth="4" 
                        fill="transparent" 
                        strokeDasharray={circumference} 
                        strokeDashoffset={offset} 
                        strokeLinecap="round"
                        className="text-indigo-600 dark:text-indigo-500 transition-all duration-1000 ease-out" 
                    />
                 </svg>
                 {/* Percentage Text Centered in the circle */}
                 <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-900 dark:text-white">
                    {percentage}%
                 </span>
               </div>
               
               {/* Text Information describing the connection status */}
               <div className="flex-1">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">Financial Visibility</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      {connectedAccounts} of {totalAccounts} accounts connected via AA
                  </p>
               </div>
            </div>
            
            {/* Right Section: Verification Badge and Action Button */}
            <div className="flex items-center justify-between w-full md:w-auto gap-4 md:gap-6 pl-16 md:pl-0">
               {/* Verified Data Badge */}
               <div className="flex items-center gap-2 px-3 py-1.5 bg-green-50 dark:bg-green-500/10 rounded-lg border border-green-100 dark:border-green-500/20">
                  <CheckCircle className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                  <span className="text-xs font-medium text-green-700 dark:text-green-300">Verified Data</span>
               </div>
               {/* Manage Consents Button */}
               <button onClick={() => onNavigate('consents')} className="flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors">
                   Manage Consents <ChevronRight className="w-3 h-3" />
               </button>
            </div>
        </div>
      </div>
    );
  };

  // 3. Trust Footer Component
  // Displays a static footer reassuring the user about data security.
  const TrustFooter = () => (
     <div className="mt-12 py-6 border-t border-gray-200 dark:border-gray-800 text-center">
        <div className="flex justify-center items-center gap-2 mb-2 text-gray-400 dark:text-gray-500">
           <Lock className="w-4 h-4" />
           <span className="text-xs font-medium uppercase tracking-wider">Regulated & Secure</span>
        </div>
        <p className="text-xs text-gray-400 max-w-lg mx-auto leading-relaxed px-4">
           Open Account Aggregator is a read-only financial information app. We never store your banking credentials. 
           All insights are based only on data you have consented to share.
        </p>
     </div>
  );

  // --- VIEW LOGIC: FAMILY SEGMENT ---
  // Renders a specific layout if the user is in the 'Family' segment.
  if (segment === 'family') {
    // Define quick access menu items specific to family needs
    const familyMenuItems = [
      { icon: Users, label: 'Family Accounts', screen: 'accounts', value: '4 members', color: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400' },
      { icon: Shield, label: 'Insurance Vault', screen: 'insurance', value: '8 policies', color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400' },
      { icon: TrendingUp, label: 'Investments', screen: 'investments', value: '₹45.6L', color: 'bg-cyan-500/10 text-cyan-600 dark:bg-cyan-500/20 dark:text-cyan-400' },
      { icon: Home, label: 'Loans', screen: 'loans', value: '₹28L', color: 'bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400' },
    ] as const;

    return (
      <div className="space-y-6">
        {/* Render Health Status Widget */}
        <FinancialHealthStatusWidget />
        
        {/* Render Updated Data Health Widget with Circular Chart */}
        <DataHealthWidget />
        
        {/* Priority Insights Section */}
        <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Priority Insights</h3>
            {/* Conditionally render insights list or an empty state message */}
            {insights.length > 0 ? (
                insights.map(insight => (
                    <InsightCard key={insight.id} insight={insight} />
                ))
            ) : (
                <div className="p-8 text-center bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                    <p className="text-gray-500">No critical alerts found. Your financial health looks stable.</p>
                </div>
            )}
        </div>

        {/* Family Feature Grid - Navigation Cards */}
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

  // --- VIEW LOGIC: STUDENT SEGMENT ---
  // Renders a specific layout if the user is in the 'Student' segment.
  if (segment === 'student') {
    return (
      <div className="space-y-6">
        {/* Student view simplifies things by showing Data Health but hiding the complex Health Score widget */}
        <DataHealthWidget />
        
        {/* Financial Guidance Section */}
        <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Financial Guidance</h3>
             {/* Filter out Critical alerts to reduce anxiety for students, focus on tips */}
             {insights.filter(i => i.type !== 'CRITICAL').length > 0 ? (
                insights.filter(i => i.type !== 'CRITICAL').map(insight => (
                    <InsightCard key={insight.id} insight={insight} />
                ))
            ) : (
                <div className="p-8 text-center bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                    <p className="text-gray-500">You're doing great! Keep tracking your expenses.</p>
                </div>
            )}
        </div>

        {/* Simple 2-column Navigation for Students */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {/* Accounts Card */}
             <Card onClick={() => onNavigate('accounts')} className="cursor-pointer hover:bg-gray-50 dark:hover:bg-[#1E2430]">
                <div className="flex items-center gap-3">
                    <Wallet className="w-5 h-5 text-indigo-500" />
                    <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">Accounts & UPI</h4>
                        <p className="text-xs text-gray-500">View balances</p>
                    </div>
                </div>
             </Card>
             {/* Goals Card */}
             <Card onClick={() => onNavigate('goals')} className="cursor-pointer hover:bg-gray-50 dark:hover:bg-[#1E2430]">
                <div className="flex items-center gap-3">
                    <PiggyBank className="w-5 h-5 text-yellow-500" />
                    <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">Savings Jars</h4>
                        <p className="text-xs text-gray-500">Track goals</p>
                    </div>
                </div>
             </Card>
        </div>
        
        <TrustFooter />
      </div>
    );
  }

  // --- VIEW LOGIC: PRO SEGMENT (DEFAULT) ---
  // The default view for 'Pro' users, showing full functionality.
  
  // Define menu items for Pro view
  const menuItems = [
    { icon: LayoutGrid, label: 'Accounts', screen: 'accounts', color: 'bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400' },
    { icon: FileText, label: 'Transactions', screen: 'transactions', color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400' },
    { icon: TrendingUp, label: 'Investments', screen: 'investments', color: 'bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400' },
    { icon: Home, label: 'Loans', screen: 'loans', color: 'bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400' },
    { icon: CreditCard, label: 'Credit Cards', screen: 'cards', color: 'bg-pink-500/10 text-pink-600 dark:bg-pink-500/20 dark:text-pink-400' },
  ] as const;

  return (
    <div className="space-y-6">
      {/* 1. Overall Health Score Widget */}
      <FinancialHealthStatusWidget />
      
      {/* 2. Insight Stream Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Decision Support</h3>
            <span className="text-xs font-medium text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                Based on Consented Data
            </span>
        </div>
        
        {/* Render List of Insight Cards */}
        <div className="space-y-4">
            {insights.map(insight => (
                <InsightCard key={insight.id} insight={insight} />
            ))}
        </div>
      </div>

      {/* 3. Data Connection Health Widget with Percentage */}
      <DataHealthWidget />

      {/* 4. Quick Actions / Data Sources Grid */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Data Sources</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {menuItems.map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => onNavigate(item.screen as ScreenName)}
              className="group bg-white dark:bg-[#151A23] hover:bg-gray-50 dark:hover:bg-[#1E2430] border border-gray-200 dark:border-gray-800 rounded-2xl p-4 cursor-pointer transition-all duration-200"
            >
              {/* Colored Icon Container with Hover Effect */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.color} group-hover:scale-110 transition-transform`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h4 className="text-gray-700 dark:text-gray-200 font-medium">{item.label}</h4>
            </div>
          ))}
        </div>
      </div>
      
      {/* Footer Disclaimer */}
      <TrustFooter />
    </div>
  );
};
