import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Modal } from '../components/Modal';
import { Button } from '../components/Button';
import { useCurrency } from '../contexts/CurrencyContext';
import { ScreenName, UserSegment, Transaction } from '../../database/types';
import { 
  ACCOUNTS, CARDS, GOALS, INSIGHTS, INSURANCE, INVESTMENTS, LOANS, SIPS, TRANSACTIONS,
  STUDENT_ACCOUNTS, STUDENT_GOALS, STUDENT_INVESTMENTS, SPLIT_BILLS, STUDENT_DEALS, REWARDS,
  FAMILY_MEMBERS, FAMILY_DOCUMENTS, FAMILY_CLAIMS, FAMILY_ALERTS, FAMILY_INSURANCE, FAMILY_LOANS, FAMILY_INVESTMENTS
} from '../../database/constants';
import { 
    AlertCircle, TrendingUp, Award, DollarSign, ArrowLeft, Shield, Clock, Tag, Gift, Users, 
    FileText, Download, Bell, AlertTriangle, CheckCircle, ChevronRight, User, LogOut, 
    HelpCircle, Lock, Smartphone, Globe, CreditCard, Scan, Sparkles, Split 
} from 'lucide-react';

interface DetailsProps {
  screen: ScreenName;
  onNavigate: (s: ScreenName) => void;
  segment: UserSegment;
}

export const Details: React.FC<DetailsProps> = ({ screen, onNavigate, segment }) => {
  
  // -- Local State for Interactive Features --
  const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);
  const [isTxnModalOpen, setIsTxnModalOpen] = useState(false);
  const [scanningDocId, setScanningDocId] = useState<string | null>(null);
  const [scannedData, setScannedData] = useState<any | null>(null);

  const BackButton = () => (
    <button 
      onClick={() => onNavigate('dashboard')} 
      className="flex items-center text-sm font-medium text-gray-900 dark:text-white mb-6 hover:opacity-80 transition-opacity"
    >
      <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
    </button>
  );

  const isTopLevel = ['reports', 'settings', 'manage'].includes(screen);

  // -- Transaction Handler --
  const handleTxnClick = (txn: Transaction) => {
    setSelectedTxn(txn);
    setIsTxnModalOpen(true);
  };

  // -- Document Scan Handler --
  const handleScanDoc = (id: string) => {
    setScanningDocId(id);
    setTimeout(() => {
        setScanningDocId(null);
        setScannedData({ date: '15 Mar 2025', amount: '₹12,500' });
        // In a real app, this would show a toast
        alert('OCR Complete: Renewal Date found as 15 Mar 2025');
    }, 2000);
  };

  // -- Reports Screen (Manual SVG Implementation) --
  if (screen === 'reports') {
    const barData = [
        { name: 'Jun', income: 65000, expense: 40000 },
        { name: 'Jul', income: 40000, expense: 35000 },
        { name: 'Aug', income: 75000, expense: 50000 },
        { name: 'Sep', income: 50000, expense: 45000 },
        { name: 'Oct', income: 85000, expense: 60000 },
        { name: 'Nov', income: 60000, expense: 40000 },
    ];
    const maxVal = 90000;

    const pieData = [
        { name: 'Housing', value: 35, color: 'text-blue-500' },
        { name: 'Food', value: 20, color: 'text-green-500' },
        { name: 'Transport', value: 15, color: 'text-yellow-500' },
        { name: 'Savings', value: 20, color: 'text-purple-500' },
        { name: 'Fun', value: 10, color: 'text-red-500' },
    ];
    
    // Calculate cummulative percentages for SVG dasharray
    let cumulativePercent = 0;
    const pieSegments = pieData.map(d => {
        const start = cumulativePercent;
        cumulativePercent += d.value;
        return { ...d, start, end: cumulativePercent };
    });

    return (
      <div className="space-y-6">
        {/* Income vs Expense Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 h-[350px] flex flex-col">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Income vs Expense</h3>
            <div className="flex-1 w-full flex items-end justify-between gap-2 px-2">
                {barData.map((d, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 h-full justify-end flex-1 group relative">
                        {/* Tooltip */}
                        <div className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-xs p-2 rounded z-10 whitespace-nowrap">
                            <div className="font-semibold">{d.name}</div>
                            <div className="text-indigo-300">Inc: ₹{d.income.toLocaleString()}</div>
                            <div className="text-green-300">Exp: ₹{d.expense.toLocaleString()}</div>
                        </div>
                        
                        <div className="flex gap-1 items-end w-full justify-center h-[80%]">
                            {/* Income Bar */}
                            <div 
                                className="w-2.5 md:w-4 bg-indigo-500 rounded-t-sm transition-all duration-500 hover:bg-indigo-400"
                                style={{ height: `${(d.income / maxVal) * 100}%` }}
                            ></div>
                            {/* Expense Bar */}
                            <div 
                                className="w-2.5 md:w-4 bg-green-500 rounded-t-sm transition-all duration-500 hover:bg-green-400"
                                style={{ height: `${(d.expense / maxVal) * 100}%` }}
                            ></div>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{d.name}</span>
                    </div>
                ))}
            </div>
            {/* Legend */}
            <div className="flex justify-center gap-4 mt-4 text-xs font-medium">
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 bg-indigo-500 rounded-sm"></div>
                    <span className="text-gray-600 dark:text-gray-300">Income</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-sm"></div>
                    <span className="text-gray-600 dark:text-gray-300">Expense</span>
                </div>
            </div>
          </Card>

          <Card className="p-6 h-[350px] flex flex-col">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Category Breakdown</h3>
            <div className="flex-1 flex items-center justify-center relative">
                {/* SVG Donut Chart */}
                <svg viewBox="0 0 100 100" className="w-48 h-48 -rotate-90">
                    {pieSegments.map((seg, i) => {
                        // Calculate stroke-dasharray
                        // Circumference = 2 * pi * r. r=40 => C ~ 251.2
                        const C = 2 * Math.PI * 40;
                        const length = (seg.value / 100) * C;
                        // dasharray: length (visible), C (gap)
                        // dashoffset: - (start / 100) * C
                        const offset = -((seg.start) / 100) * C;
                        
                        // Map color class to hex or currentcolor
                        const colorMap: Record<string, string> = {
                            'text-blue-500': '#3B82F6',
                            'text-green-500': '#22C55E',
                            'text-yellow-500': '#EAB308',
                            'text-purple-500': '#A855F7',
                            'text-red-500': '#EF4444'
                        };

                        return (
                            <circle 
                                key={i}
                                cx="50" 
                                cy="50" 
                                r="40" 
                                fill="transparent" 
                                stroke={colorMap[seg.color]} 
                                strokeWidth="12"
                                strokeDasharray={`${length} ${C}`} 
                                strokeDashoffset={offset}
                                className="transition-all duration-300 hover:opacity-80"
                            />
                        );
                    })}
                </svg>
                {/* Center Text */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">Nov</span>
                        <p className="text-xs text-gray-500">2024</p>
                    </div>
                </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3 mt-4">
                {pieData.map(d => (
                    <div key={d.name} className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
                        <div className={`w-2 h-2 rounded-full ${d.color.replace('text-', 'bg-')}`}></div>
                        {d.name}
                    </div>
                ))}
            </div>
          </Card>
        </div>

        {/* Detailed List */}
        <Card>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Financial Events</h3>
            <button className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">Export CSV</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <FileText className="w-4 h-4 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Monthly Statement - Oct</p>
                    <p className="text-xs text-gray-500">Generated on 1 Nov 2024</p>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400">
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  // -- Family: Documents (with OCR) --
  if (screen === 'documents') {
    return (
      <>
        <BackButton />
        <div className="space-y-4">
          {FAMILY_DOCUMENTS.map((doc) => (
            <Card key={doc.id} className="flex items-center gap-4 group">
               <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-white" />
               </div>
               <div className="flex-1">
                 <h3 className="font-semibold text-gray-900 dark:text-white">{doc.title}</h3>
                 <p className="text-xs text-gray-500 mt-1">{doc.type} • Uploaded {doc.date}</p>
               </div>
               <div className="flex items-center gap-2">
                  {/* OCR Button */}
                  <button 
                    onClick={() => handleScanDoc(doc.id)}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    title="Scan for details"
                  >
                    {scanningDocId === doc.id ? (
                        <span className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin block"></span>
                    ) : (
                        <Scan className="w-4 h-4" />
                    )}
                  </button>
                  <div className="text-right">
                    <span className="text-xs text-gray-400 block">{doc.size}</span>
                  </div>
               </div>
            </Card>
          ))}
        </div>
      </>
    );
  }

  // -- Transactions (Interactive Modal) --
  if (screen === 'transactions') {
    return (
      <>
        {!isTopLevel && <BackButton />}
        <div className="space-y-3">
          {TRANSACTIONS.map((txn) => (
            <Card 
                key={txn.id} 
                onClick={() => handleTxnClick(txn)}
                className="flex justify-between items-center py-4 hover:bg-gray-50 dark:hover:bg-[#1E2430] cursor-pointer transition-colors"
            >
               <div className="flex items-center gap-4">
                 <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center border border-gray-200 dark:border-gray-700">
                    <DollarSign className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-gray-900 dark:text-white">{txn.name}</h3>
                   <p className="text-xs text-gray-500 mt-0.5">{txn.date}</p>
                 </div>
               </div>
               <span className={`font-semibold ${txn.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
                 {txn.amount}
               </span>
            </Card>
          ))}
        </div>

        {/* Transaction Edit Modal */}
        <Modal 
            isOpen={isTxnModalOpen} 
            onClose={() => setIsTxnModalOpen(false)}
            title="Transaction Details"
        >
            {selectedTxn && (
                <div className="space-y-6">
                    <div className="text-center pb-4 border-b border-gray-100 dark:border-gray-800">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{selectedTxn.amount}</h2>
                        <p className="text-gray-500">{selectedTxn.name}</p>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-400 mb-2">Category</label>
                        <select className="w-full bg-gray-50 dark:bg-[#0B0E14] border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 text-gray-900 dark:text-white">
                            <option>{selectedTxn.category}</option>
                            <option>Food & Dining</option>
                            <option>Shopping</option>
                            <option>Business</option>
                        </select>
                    </div>

                    <div className="flex gap-4">
                        <Button variant="outline" fullWidth onClick={() => setIsTxnModalOpen(false)}>
                            Cancel
                        </Button>
                        <Button fullWidth onClick={() => setIsTxnModalOpen(false)}>
                            Save Changes
                        </Button>
                    </div>

                    <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                         <button className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-sm font-medium hover:underline">
                             <Split className="w-4 h-4" /> Split Transaction
                         </button>
                    </div>
                </div>
            )}
        </Modal>
      </>
    );
  }

  // -- Default renders for other screens --

  if (screen === 'settings') {
    const { currency, setCurrency } = useCurrency();
    
    const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newCurrency = e.target.value as 'INR' | 'USD' | 'EUR' | 'GBP' | 'JPY' | 'AUD' | 'CAD' | 'SGD' | 'CHF' | 'CNY';
      setCurrency(newCurrency);
    };
    
    return (
      <div className="space-y-6 max-w-2xl">
        <Card className="divide-y divide-gray-100 dark:divide-gray-800">
          <div className="py-4 first:pt-0">
            <h3 className="font-medium text-gray-900 dark:text-white mb-4">App Preferences</h3>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Push Notifications</p>
                  <p className="text-xs text-gray-500">Receive alerts about transactions and bills</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Currency</p>
                  <p className="text-xs text-gray-500">Display currency for all accounts</p>
                </div>
              </div>
              <select 
                className="bg-gray-50 dark:bg-[#0B0E14] border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2"
                value={currency.code}
                onChange={handleCurrencyChange}
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="JPY">JPY (¥)</option>
                <option value="AUD">AUD (A$)</option>
                <option value="CAD">CAD (C$)</option>
                <option value="SGD">SGD (S$)</option>
                <option value="CHF">CHF (CHF)</option>
                <option value="CNY">CNY (¥)</option>
              </select>
            </div>
          </div>

          <div className="py-4">
            <h3 className="font-medium text-gray-900 dark:text-white mb-4">Security</h3>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">App Lock</p>
                  <p className="text-xs text-gray-500">Require PIN or Biometric to open app</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (screen === 'manage') {
    return (
      <div className="space-y-6">
        <Card className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
           <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 p-1">
              <div className="w-full h-full rounded-full bg-white dark:bg-[#151A23] p-1">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full rounded-full bg-gray-100" />
              </div>
           </div>
           <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Rahul Kumar</h2>
              <p className="text-gray-500 dark:text-gray-400">Premium Member • Joined Jan 2023</p>
              <div className="flex gap-3 mt-4 justify-center md:justify-start">
                 <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors">Edit Profile</button>
                 <button 
                    onClick={() => onNavigate('segment_select')}
                    className="px-4 py-2 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                 >
                    Switch Segment
                 </button>
              </div>
           </div>
        </Card>
      </div>
    );
  }

  if (screen === 'retirement') {
    return (
      <>
        <BackButton />
        <Card className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Retirement Planning Overview</h3>
          <p className="text-sm text-gray-500 mb-8">Planning for retirement at age 60</p>
          <div className="grid grid-cols-2 gap-8 mb-8">
             <div><p className="text-xs text-gray-500 mb-1">Current Age</p><p className="text-2xl font-bold text-gray-900 dark:text-white">42 years</p></div>
             <div><p className="text-xs text-gray-500 mb-1">Years to Retirement</p><p className="text-2xl font-bold text-gray-900 dark:text-white">18 years</p></div>
             <div><p className="text-xs text-gray-500 mb-1">Corpus Needed</p><p className="text-2xl font-bold text-gray-900 dark:text-white">₹2.4 Cr</p></div>
             <div><p className="text-xs text-gray-500 mb-1">Current Corpus</p><p className="text-2xl font-bold text-blue-600 dark:text-blue-400">₹45,60,000</p></div>
          </div>
          <div className="w-full bg-black dark:bg-white h-3 mb-6 rounded-full overflow-hidden">
             <div className="w-full h-full bg-gray-200 dark:bg-gray-800"><div className="bg-gray-900 dark:bg-gray-100 h-full" style={{ width: '19%' }}></div></div>
          </div>
        </Card>
      </>
    );
  }

  // Fallback for simple list screens (Claims, Alerts, Deals, etc.) that don't need interactive updates right now
  if (screen === 'claims') return <><BackButton /><div className="space-y-4">{FAMILY_CLAIMS.map((c) => <Card key={c.id}><h3 className="font-semibold dark:text-white">{c.title}</h3><p className="text-xs text-gray-500">{c.amount}</p></Card>)}</div></>;
  if (screen === 'alerts') return <><BackButton /><div className="space-y-4">{FAMILY_ALERTS.map((a) => <Card key={a.id}><h3 className="font-semibold dark:text-white">{a.title}</h3><p className="text-xs text-gray-500">{a.description}</p></Card>)}</div></>;
  if (screen === 'deals') return <><BackButton /><div className="space-y-4">{STUDENT_DEALS.map((d) => <Card key={d.id}><h3 className="font-semibold dark:text-white">{d.title}</h3><p className="text-green-500 font-bold">{d.discount}</p></Card>)}</div></>;
  if (screen === 'split_bills') return <><BackButton /><div className="space-y-4">{SPLIT_BILLS.map((b) => <Card key={b.id}><h3 className="font-semibold dark:text-white">{b.title}</h3><p className="text-xs text-gray-500">{b.amount}</p></Card>)}</div></>;
  if (screen === 'rewards') return <><BackButton /><div className="space-y-4">{REWARDS.map((r) => <Card key={r.id}><h3 className="font-semibold dark:text-white">{r.title}</h3><p className="text-orange-500 font-bold">{r.points}</p></Card>)}</div></>;
  
  // Standard list screens
  if (screen === 'accounts') return <>{!isTopLevel && <BackButton />}<div className="space-y-4">{(segment === 'student' ? STUDENT_ACCOUNTS : (segment === 'family' ? FAMILY_MEMBERS : ACCOUNTS)).map((acc: any) => <Card key={acc.id} className="py-4"><h3 className="font-semibold dark:text-white">{acc.name}</h3><p className="text-xl font-bold dark:text-white">{acc.balance || acc.totalBalance}</p></Card>)}</div></>;
  if (screen === 'investments') return <>{!isTopLevel && <BackButton />}<div className="space-y-3">{(segment === 'family' ? FAMILY_INVESTMENTS : (segment === 'student' ? STUDENT_INVESTMENTS : INVESTMENTS)).map((inv) => <Card key={inv.id} className="py-4"><h3 className="font-semibold dark:text-white">{inv.name}</h3><p className="text-lg font-bold dark:text-white">{inv.value}</p></Card>)}</div></>;
  if (screen === 'goals') return <>{!isTopLevel && <BackButton />}<div className="grid grid-cols-1 md:grid-cols-3 gap-4">{(segment === 'student' ? STUDENT_GOALS : GOALS).map((g) => <Card key={g.id}><h3 className="font-semibold dark:text-white">{g.name}</h3><div className="w-full bg-gray-200 h-1.5 mt-2 rounded-full"><div className="bg-indigo-600 h-1.5 rounded-full" style={{width: `${g.percentage}%`}}></div></div></Card>)}</div></>;
  if (screen === 'loans') return <>{!isTopLevel && <BackButton />}<div className="space-y-4">{(segment === 'family' ? FAMILY_LOANS : LOANS).map((l) => <Card key={l.id} className="py-4"><h3 className="font-semibold dark:text-white">{l.name}</h3><p className="text-lg font-bold dark:text-white">{l.outstanding}</p></Card>)}</div></>;
  if (screen === 'insurance') return <>{!isTopLevel && <BackButton />}<div className="space-y-4">{(segment === 'family' ? FAMILY_INSURANCE : INSURANCE).map((i) => <Card key={i.id} className="py-4"><h3 className="font-semibold dark:text-white">{i.name}</h3><p className="text-base font-semibold dark:text-white">{i.coverage}</p></Card>)}</div></>;
  if (screen === 'cards') return <>{!isTopLevel && <BackButton />}<div className="grid grid-cols-1 md:grid-cols-2 gap-4">{CARDS.map((c) => <Card key={c.id}><h3 className="font-semibold dark:text-white">{c.name}</h3><div className="w-full bg-gray-200 h-2 mt-4 rounded-full"><div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full" style={{width: `${c.progress}%`}}></div></div></Card>)}</div></>;
  if (screen === 'insights') return <>{!isTopLevel && <BackButton />}<div className="space-y-4">{INSIGHTS.map((i) => <Card key={i.id}><h3 className="font-semibold dark:text-white">{i.title}</h3><p className="text-sm text-gray-500">{i.explanation}</p></Card>)}</div></>;

  return null;
};