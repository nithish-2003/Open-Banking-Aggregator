
export interface BankAccount {
  id: string;
  name: string;
  type: string;
  balance: string;
  mask: string;
  source?: 'AA' | 'MANUAL'; // AA = Account Aggregator, MANUAL = User Upload
  lastUpdated?: string;
  confidence?: 'high' | 'medium' | 'low';
  reliabilityScore: number; // 0.0 to 1.0 based on freshness and source
  consentId?: string;
}

export interface CreditCard {
  id: string;
  name: string;
  dueData: string;
  usedAmount: string;
  totalLimit: string;
  minDue: string;
  progress: number;
  source?: 'AA' | 'MANUAL';
  reliabilityScore: number;
  consentId?: string;
}

export interface Investment {
  id: string;
  name: string;
  value: string; // Current value or NAV
  subtitle: string; // "12 stocks" or NAV value
  returns?: string; // "+15.2%"
  isPositive?: boolean;
  source?: 'AA' | 'MANUAL';
  reliabilityScore: number;
}

export interface SIP {
  id: string;
  name: string;
  amount: string;
  nextDate: string;
  source?: 'AA' | 'MANUAL';
}

export interface Loan {
  id: string;
  name: string;
  timeLeft: string;
  outstanding: string;
  emi: string;
  status?: 'Active' | 'Overdue' | 'Closed' | 'Foreclosed'; // Added for credit analysis
  // Extended properties for Family Loans
  bank?: string;
  interest?: string;
  tenureLabel?: string;
  source?: 'AA' | 'MANUAL';
  reliabilityScore: number;
  consentId?: string;
}

export interface Insurance {
  id: string;
  name: string;
  coverage: string;
  premium: string;
  renewalDate: string;
  // Extended properties
  provider?: string;
  policyNumber?: string;
  source?: 'AA' | 'MANUAL';
}

// --- New Consent Related Types ---

export interface Consent {
  id: string;
  fipName: string; // Financial Information Provider (e.g., HDFC Bank)
  fipLogo?: string;
  status: 'ACTIVE' | 'EXPIRED' | 'REVOKED' | 'PENDING';
  dataTypes: string[]; // ['PROFILE', 'SUMMARY', 'TRANSACTIONS']
  expiryDate: string;
  lastFetched: string;
  purpose: string;
}

export interface Goal {
  id: string;
  name: string;
  current: string;
  target: string;
  percentage: number;
}

export interface Transaction {
  id: string;
  name: string;
  date: string;
  type: 'debit' | 'credit';
  amount: string;
  category: string;
}

// --- Financial Engine Types ---

export type InsightSeverity = 'CRITICAL' | 'WARNING' | 'INFO' | 'POSITIVE';

export interface Insight {
  id: string;
  title: string;
  explanation: string; // The "Why"
  type: InsightSeverity;
  dataUsed: string[]; // List of accounts/sources used to derive this
  confidence: number; // 0.0 to 1.0
  safeNextStep: string; // Non-advisory, safe action
  limitations: string; // "Data from HDFC is 4 days old"
}

export interface FinancialHealthStatus {
  status: 'HEALTHY' | 'CAUTION' | 'AT_RISK' | 'UNKNOWN';
  score: number;
  mainDriver: string;
}

export interface SplitBill {
  id: string;
  title: string;
  totalAmount: string;
  peopleCount: number;
  status: 'pending' | 'settled';
  amount: string; // "You owe ₹170" or "You get ₹150"
  type: 'owe' | 'receive';
}

export interface StudentDeal {
  id: string;
  title: string;
  category: string;
  discount: string;
  expiry: string;
}

export interface Reward {
  id: string;
  title: string;
  points: string;
  value?: string;
  expiry: string;
}

// -- Family Specific Types --

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  accountsCount: number;
  totalBalance: string;
}

export interface Document {
  id: string;
  title: string;
  type: string;
  date: string;
  size: string;
  category: 'property' | 'legal' | 'identity' | 'medical' | 'education';
}

export interface Claim {
  id: string;
  title: string; // "Mother - Meera Sharma"
  provider: string;
  date: string;
  amount: string;
  status: 'Under Review' | 'Approved' | 'Settled';
}

export interface Alert {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'urgent' | 'warning' | 'info';
}

export type UserSegment = 'pro' | 'student' | 'family';

export type ScreenName = 
  | 'onboarding_phone'
  | 'onboarding_otp'
  | 'onboarding_pin'
  | 'onboarding_bio'
  | 'segment_select'
  | 'dashboard'
  | 'consents' // New Screen
  | 'accounts'
  | 'transactions'
  | 'cards'
  | 'investments'
  | 'loans'
  | 'insurance'
  | 'goals'
  | 'insights'
  | 'split_bills'
  | 'deals'
  | 'rewards'
  | 'documents'
  | 'retirement'
  | 'claims'
  | 'alerts'
  | 'reports'
  | 'settings'
  | 'manage';
