import { Consent } from '../../database/types';

// Mock data for demonstration
const MOCK_AA_PROVIDERS: AAProvider[] = [
  { id: 'finvu', name: 'Finvu', status: 'active' },
  { id: 'cookiejar', name: 'Cookiejar', status: 'active' },
  { id: 'cams', name: 'CAMS', status: 'active' },
  { id: 'perfios', name: 'Perfios', status: 'active' },
];

const MOCK_CONSENTS: Consent[] = [
  {
    id: 'consent-1',
    fipName: 'HDFC Bank',
    status: 'ACTIVE',
    dataTypes: ['PROFILE', 'SUMMARY', 'TRANSACTIONS'],
    expiryDate: '2024-12-31',
    lastFetched: '2023-11-15',
    purpose: 'Wealth management and analytics'
  },
  {
    id: 'consent-2',
    fipName: 'ICICI Bank',
    status: 'ACTIVE',
    dataTypes: ['PROFILE', 'SUMMARY'],
    expiryDate: '2024-10-30',
    lastFetched: '2023-11-14',
    purpose: 'Credit assessment'
  },
  {
    id: 'consent-3',
    fipName: 'SBI',
    status: 'EXPIRED',
    dataTypes: ['TRANSACTIONS'],
    expiryDate: '2023-10-30',
    lastFetched: '2023-10-29',
    purpose: 'Financial reporting'
  }
];

export interface AAProvider {
  id: string;
  name: string;
  status: 'active' | 'inactive';
}

export interface AAConnectionRequest {
  providerId: string;
  userId: string;
  dataTypes: string[];
  purpose: string;
  validityDays: number;
}

export interface AAConnectionResponse {
  consentId: string;
  status: 'initiated' | 'pending' | 'granted' | 'rejected';
  redirectUrl?: string;
}

/**
 * Get list of available Account Aggregators
 */
export const getAvailableAAProviders = (): Promise<AAProvider[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_AA_PROVIDERS);
    }, 500);
  });
};

/**
 * Request consent from a specific Account Aggregator
 */
export const requestConsent = (request: AAConnectionRequest): Promise<AAConnectionResponse> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!request.providerId || !request.userId) {
        reject(new Error('Missing required fields'));
        return;
      }
      
      // In a real implementation, this would initiate the consent flow
      // and return a redirect URL to the AA's consent page
      resolve({
        consentId: `consent-${Date.now()}`,
        status: 'initiated',
        redirectUrl: `https://mock-aa-provider.com/consent?provider=${request.providerId}&user=${request.userId}`
      });
    }, 1000);
  });
};

/**
 * Get user's existing consents
 */
export const getUserConsents = (userId: string): Promise<Consent[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // In a real implementation, this would fetch from database
      resolve(MOCK_CONSENTS);
    }, 500);
  });
};

/**
 * Renew an existing consent
 */
export const renewConsent = (consentId: string): Promise<Consent> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const consent = MOCK_CONSENTS.find(c => c.id === consentId);
      if (!consent) {
        reject(new Error('Consent not found'));
        return;
      }
      
      // In a real implementation, this would call the AA's API to renew consent
      resolve({
        ...consent,
        status: 'ACTIVE',
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] // 1 year from now
      });
    }, 1000);
  });
};

/**
 * Revoke an existing consent
 */
export const revokeConsent = (consentId: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const consent = MOCK_CONSENTS.find(c => c.id === consentId);
      if (!consent) {
        reject(new Error('Consent not found'));
        return;
      }
      
      // In a real implementation, this would call the AA's API to revoke consent
      resolve(true);
    }, 1000);
  });
};

/**
 * Fetch data from connected institutions
 */
export const fetchInstitutionData = (userId: string): Promise<any> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // In a real implementation, this would fetch actual data from AAs
      resolve({
        accounts: [
          { id: 'acc-1', name: 'Savings Account', balance: '45000', type: 'Savings', institution: 'HDFC Bank' },
          { id: 'acc-2', name: 'Checking Account', balance: '12000', type: 'Current', institution: 'ICICI Bank' },
        ],
        transactions: [
          { id: 'txn-1', date: '2023-11-10', amount: '-2500', description: 'Grocery Store', category: 'Food' },
          { id: 'txn-2', date: '2023-11-08', amount: '-1200', description: 'Gas Station', category: 'Transport' },
          { id: 'txn-3', date: '2023-11-05', amount: '50000', description: 'Salary Credit', category: 'Income' },
        ],
        cards: [
          { id: 'card-1', name: 'Platinum Credit Card', usedAmount: '12500', totalLimit: '200000', institution: 'HDFC Bank' },
        ],
        loans: [
          { id: 'loan-1', name: 'Home Loan', outstanding: '2500000', emi: '25000', institution: 'SBI' },
        ]
      });
    }, 1500);
  });
};