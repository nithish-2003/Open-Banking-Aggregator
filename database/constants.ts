
import { Alert, BankAccount, Claim, Consent, CreditCard, Document, FamilyMember, Goal, Insight, Insurance, Investment, Loan, Reward, SIP, SplitBill, StudentDeal, Transaction } from "./types";

// --- New Consent Data ---
export const CONSENTS: Consent[] = [
  { 
    id: 'c1', 
    fipName: 'HDFC Bank', 
    status: 'ACTIVE', 
    dataTypes: ['Profile', 'Summary', 'Transactions'], 
    expiryDate: '12 Dec 2025', 
    lastFetched: '2 mins ago',
    purpose: 'Personal Finance Management'
  },
  { 
    id: 'c2', 
    fipName: 'ICICI Bank', 
    status: 'ACTIVE', 
    dataTypes: ['Profile', 'Summary'], 
    expiryDate: '10 Jan 2025', 
    lastFetched: '1 hour ago',
    purpose: 'Expense Tracking'
  },
  { 
    id: 'c3', 
    fipName: 'CAMS (Mutual Funds)', 
    status: 'EXPIRED', 
    dataTypes: ['Summary'], 
    expiryDate: '01 Nov 2024', 
    lastFetched: '20 days ago',
    purpose: 'Wealth Overview'
  },
  { 
    id: 'c4', 
    fipName: 'SBI Life Insurance', 
    status: 'PENDING', 
    dataTypes: ['Policy Summary'], 
    expiryDate: '-', 
    lastFetched: '-',
    purpose: 'Insurance Coverage Analysis'
  }
];

// Added reliabilityScore to Accounts
export const ACCOUNTS: BankAccount[] = [
  { id: '1', name: 'HDFC Bank Savings', type: 'Savings', balance: '₹2,45,320', mask: '****4521', source: 'AA', lastUpdated: 'Just now', confidence: 'high', reliabilityScore: 0.95, consentId: 'c1' },
  { id: '2', name: 'ICICI Salary Account', type: 'Current', balance: '₹1,85,640', mask: '****7890', source: 'AA', lastUpdated: '1 hr ago', confidence: 'high', reliabilityScore: 0.90, consentId: 'c2' },
  { id: '3', name: 'SBI Fixed Deposit', type: 'FD', balance: '₹5,00,000', mask: '****2341', source: 'MANUAL', lastUpdated: '15 days ago', confidence: 'medium', reliabilityScore: 0.50 },
];

export const STUDENT_ACCOUNTS: BankAccount[] = [
  { id: '1', name: 'SBI UPI', type: 'Savings', balance: '₹5,420', mask: 'student@sbi', source: 'AA', lastUpdated: 'Just now', reliabilityScore: 0.95 },
  { id: '2', name: 'Paytm Wallet', type: 'Wallet', balance: '₹680', mask: '9876543210', source: 'MANUAL', lastUpdated: '2 days ago', reliabilityScore: 0.6 },
];

export const CARDS: CreditCard[] = [
  { id: '1', name: 'HDFC Regalia', dueData: 'Due: 5 Dec', usedAmount: '₹45,320', totalLimit: '₹2,50,000', minDue: '₹2,266', progress: 18, source: 'AA', reliabilityScore: 0.95 },
  { id: '2', name: 'SBI SimplyCLICK', dueData: 'Due: 12 Dec', usedAmount: '₹28,450', totalLimit: '₹1,50,000', minDue: '₹1,422', progress: 19, source: 'AA', reliabilityScore: 0.9 },
  { id: '3', name: 'ICICI Amazon Pay', dueData: 'Due: 18 Dec', usedAmount: '₹12,000', totalLimit: '₹1,00,000', minDue: '₹600', progress: 12, source: 'MANUAL', reliabilityScore: 0.4 },
];

export const INVESTMENTS: Investment[] = [
  { id: '1', name: 'Nifty 50 Index Fund', value: '₹3,45,200', subtitle: '425.50', returns: '+15.2%', isPositive: true, source: 'AA', reliabilityScore: 0.9 },
  { id: '2', name: 'SBI Bluechip Fund', value: '₹2,85,400', subtitle: '680.25', returns: '+12.8%', isPositive: true, source: 'AA', reliabilityScore: 0.9 },
  { id: '3', name: 'HDFC Mid Cap Fund', value: '₹1,95,600', subtitle: '320.75', returns: '+18.5%', isPositive: true, source: 'AA', reliabilityScore: 0.9 },
  { id: '4', name: 'Zerodha Stocks', value: '₹1,24,800', subtitle: '12 stocks', returns: '+8.3%', isPositive: true, source: 'MANUAL', reliabilityScore: 0.5 },
];

export const STUDENT_INVESTMENTS: Investment[] = [
  { id: '1', name: 'Round-up Savings', value: '₹1,240', subtitle: 'Active', returns: '+₹85', isPositive: true, source: 'AA', reliabilityScore: 0.9 },
  { id: '2', name: 'Spare Change Invest', value: '₹860', subtitle: 'Active', returns: '+₹42', isPositive: true, source: 'MANUAL', reliabilityScore: 0.5 },
];

export const FAMILY_INVESTMENTS: Investment[] = [
  { id: '1', name: 'PPF Account', value: '₹12,45,000', subtitle: '2035', returns: '+7.1% p.a.', isPositive: true, source: 'MANUAL', reliabilityScore: 0.5 },
  { id: '2', name: 'Mutual Funds SIP', value: '₹18,60,000', subtitle: 'Multiple', returns: '+14.2%', isPositive: true, source: 'AA', reliabilityScore: 0.9 },
  { id: '3', name: 'NPS Tier 1', value: '₹8,90,000', subtitle: 'Auto', returns: '+10.5%', isPositive: true, source: 'AA', reliabilityScore: 0.9 },
  { id: '4', name: 'Fixed Deposits', value: '₹5,65,000', subtitle: 'Various', returns: '+6.8% p.a.', isPositive: true, source: 'MANUAL', reliabilityScore: 0.5 },
];

export const SIPS: SIP[] = [
  { id: '1', name: 'Axis Bluechip Fund', amount: '₹5,000/month', nextDate: '1 Dec 2024', source: 'AA' },
  { id: '2', name: 'Parag Parikh Flexi Cap', amount: '₹3,000/month', nextDate: '5 Dec 2024', source: 'AA' },
];

export const LOANS: Loan[] = [
  { id: '1', name: 'HDFC Personal Loan', timeLeft: '24 months left', outstanding: '₹3,20,000', emi: '₹12,500', source: 'AA', reliabilityScore: 0.95 },
  { id: '2', name: 'Bajaj Finserv Bike Loan', timeLeft: '8 months left', outstanding: '₹85,000', emi: '₹4,200', source: 'MANUAL', reliabilityScore: 0.4 },
];

export const FAMILY_LOANS: Loan[] = [
  { 
    id: '1', name: 'Home Loan', timeLeft: '15 years left', outstanding: '₹24,50,000', emi: '₹28,500', 
    bank: 'HDFC Bank', interest: '8.5% interest', tenureLabel: 'Tenure Left', source: 'AA', reliabilityScore: 0.95
  },
  { 
    id: '2', name: 'Car Loan', timeLeft: '18 months left', outstanding: '₹3,50,000', emi: '₹18,200', 
    bank: 'SBI', interest: '9.2% interest', tenureLabel: 'Tenure Left', source: 'AA', reliabilityScore: 0.9
  },
];

export const INSURANCE: Insurance[] = [
  { id: '1', name: 'HDFC Life Term Plan', coverage: '₹1 Cr', premium: '₹12,500/year', renewalDate: '15 Mar 2025', source: 'AA' },
  { id: '2', name: 'Star Health Insurance', coverage: '₹5 Lakhs', premium: '₹8,450/year', renewalDate: '22 Jan 2025', source: 'MANUAL' },
];

export const FAMILY_INSURANCE: Insurance[] = [
  { id: '1', name: 'Life Insurance', provider: 'LIC', policyNumber: '****4521', coverage: '₹1 Crore', premium: '₹24,000/year', renewalDate: '15 Mar 2025', source: 'AA' },
  { id: '2', name: 'Health Insurance', provider: 'Star Health', policyNumber: '****8934', coverage: '₹10 Lakhs', premium: '₹18,500/year', renewalDate: '22 Jan 2025', source: 'MANUAL' },
  { id: '3', name: 'Health Insurance (Parents)', provider: 'HDFC ERGO', policyNumber: '****2341', coverage: '₹5 Lakhs', premium: '₹32,000/year', renewalDate: '10 Apr 2025', source: 'AA' },
  { id: '4', name: 'Motor Insurance', provider: 'ICICI Lombard', policyNumber: '****6789', coverage: '₹8 Lakhs IDV', premium: '₹12,500/year', renewalDate: '5 Feb 2025', source: 'AA' },
  { id: '5', name: 'Term Insurance (Spouse)', provider: 'Max Life', policyNumber: '****9012', coverage: '₹50 Lakhs', premium: '₹9,800/year', renewalDate: '18 Jun 2025', source: 'MANUAL' },
];


export const GOALS: Goal[] = [
  { id: '1', name: 'Emergency Fund', current: '₹3,45,000', target: '₹5,00,000', percentage: 69 },
  { id: '2', name: 'Dream Bike', current: '₹1,85,000', target: '₹2,50,000', percentage: 74 },
  { id: '3', name: 'Europe Trip 2025', current: '₹95,000', target: '₹3,00,000', percentage: 32 },
];

export const STUDENT_GOALS: Goal[] = [
  { id: '1', name: 'Emergency Fund', current: '₹6,200', target: '₹10,000', percentage: 62 },
  { id: '2', name: 'New Laptop', current: '₹4,800', target: '₹50,000', percentage: 10 },
  { id: '3', name: 'Trip Fund', current: '₹1,300', target: '₹15,000', percentage: 8 },
];

export const TRANSACTIONS: Transaction[] = [
  { id: '1', name: 'Amazon', date: '23 Nov • Shopping', type: 'debit', amount: '-₹2,340', category: 'Shopping' },
  { id: '2', name: 'Salary Credit', date: '22 Nov • Income', type: 'credit', amount: '+₹85,000', category: 'Income' },
  { id: '3', name: 'Swiggy', date: '21 Nov • Food', type: 'debit', amount: '-₹450', category: 'Food' },
  { id: '4', name: 'Uber', date: '20 Nov • Transport', type: 'debit', amount: '-₹280', category: 'Transport' },
];

// Replaced manual insights with empty array as they will now be generated dynamically
export const INSIGHTS: Insight[] = []; 

// -- Student Specific Data --

export const SPLIT_BILLS: SplitBill[] = [
  { id: '1', title: 'Movie Night', totalAmount: '₹450', peopleCount: 3, status: 'pending', amount: '₹150', type: 'receive' },
  { id: '2', title: 'Dinner at KFC', totalAmount: '₹680', peopleCount: 4, status: 'pending', amount: '₹170', type: 'owe' },
  { id: '3', title: 'Netflix Subscription', totalAmount: '₹649', peopleCount: 4, status: 'pending', amount: '₹162', type: 'owe' },
];

export const STUDENT_DEALS: StudentDeal[] = [
  { id: '1', title: 'Amazon Prime Student', category: 'Subscription', discount: '50% off', expiry: '30 days left' },
  { id: '2', title: 'Swiggy', category: 'Food', discount: '₹100 off on ₹299', expiry: '5 days left' },
  { id: '3', title: 'BookMyShow', category: 'Entertainment', discount: '₹75 off', expiry: '15 days left' },
  { id: '4', title: 'Domino\'s Pizza', category: 'Food', discount: '₹349', expiry: 'Today' },
  { id: '5', title: 'Zomato', category: 'Food', discount: '₹285', expiry: 'Today' },
];

export const REWARDS: Reward[] = [
  { id: '1', title: 'Cashback Points', points: '450', value: '₹450', expiry: '30 days' },
  { id: '2', title: 'Referral Bonus', points: '300', value: '₹300', expiry: '60 days' },
  { id: '3', title: 'Streak Rewards', points: '100', value: '₹100', expiry: 'No expiry' },
];

// -- Family Specific Data --

export const FAMILY_MEMBERS: FamilyMember[] = [
  { id: '1', name: 'Rahul Kumar (You)', relation: 'Self', accountsCount: 3, totalBalance: '₹8,45,000' },
  { id: '2', name: 'Priya Kumar', relation: 'Spouse', accountsCount: 2, totalBalance: '₹3,20,000' },
  { id: '3', name: 'Aarav Kumar', relation: 'Son', accountsCount: 1, totalBalance: '₹1,25,000' },
  { id: '4', name: 'Meera Sharma', relation: 'Mother', accountsCount: 2, totalBalance: '₹4,50,000' },
];

export const FAMILY_DOCUMENTS: Document[] = [
  { id: '1', title: 'Property Deed - Flat 402', type: 'Property', date: '12 Jan 2024', size: '2.4 MB', category: 'property' },
  { id: '2', title: 'Will Document', type: 'Legal', date: '5 Mar 2024', size: '890 KB', category: 'legal' },
  { id: '3', title: 'PAN Cards (Family)', type: 'Identity', date: '18 Feb 2024', size: '450 KB', category: 'identity' },
  { id: '4', title: 'Aadhaar Cards', type: 'Identity', date: '18 Feb 2024', size: '380 KB', category: 'identity' },
  { id: '5', title: 'Medical Reports - Mother', type: 'Health', date: '22 Nov 2024', size: '1.2 MB', category: 'medical' },
  { id: '6', title: 'Education Certificates', type: 'Education', date: '10 Aug 2023', size: '3.1 MB', category: 'education' },
];

export const FAMILY_CLAIMS: Claim[] = [
  { id: '1', title: 'Mother - Meera Sharma', provider: 'HDFC ERGO', date: '15 Nov 2024', amount: '₹1,24,500', status: 'Under Review' },
  { id: '2', title: 'Son - Aarav Kumar', provider: 'Star Health', date: '8 Nov 2024', amount: '₹8,200', status: 'Approved' },
  { id: '3', title: 'Self - Rahul Kumar', provider: 'Star Health', date: '22 Oct 2024', amount: '₹15,600', status: 'Settled' },
];

export const FAMILY_ALERTS: Alert[] = [
  { id: '1', title: 'Insurance Renewal', description: 'Health insurance renewal due in 30 days', date: '22 Dec 2024', type: 'urgent' },
  { id: '2', title: 'Loan Payment', description: 'Home loan EMI due on 1st Dec', date: '1 Dec 2024', type: 'warning' },
  { id: '3', title: 'Investment', description: 'SIP deduction scheduled for 5th Dec', date: '5 Dec 2024', type: 'info' },
];
