import React, { createContext, useContext, useState, useEffect } from 'react';

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'JPY' | 'AUD' | 'CAD' | 'SGD' | 'CHF' | 'CNY';
export type CurrencySymbol = '₹' | '$' | '€' | '£' | '¥' | 'A$' | 'C$' | 'S$' | 'CHF' | '¥';

interface CurrencyInfo {
  code: CurrencyCode;
  symbol: CurrencySymbol;
  name: string;
  locale: string;
}

interface CurrencyContextType {
  currency: CurrencyInfo;
  setCurrency: (currency: CurrencyCode) => void;
  formatAmount: (amount: number, options?: { compact?: boolean; decimals?: number }) => string;
  convertFromINR: (amountInINR: number, targetCurrency: CurrencyCode) => number;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

// Currency exchange rates (relative to INR)
const EXCHANGE_RATES: Record<CurrencyCode, number> = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
  GBP: 0.0095,
  JPY: 1.81,
  AUD: 0.018,
  CAD: 0.016,
  SGD: 0.016,
  CHF: 0.011,
  CNY: 0.087
};

const CURRENCY_INFO: Record<CurrencyCode, CurrencyInfo> = {
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', locale: 'en-IN' },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', locale: 'en-US' },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', locale: 'de-DE' },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', locale: 'en-GB' },
  JPY: { code: 'JPY', symbol: '¥', name: 'Japanese Yen', locale: 'ja-JP' },
  AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', locale: 'en-AU' },
  CAD: { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', locale: 'en-CA' },
  SGD: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', locale: 'en-SG' },
  CHF: { code: 'CHF', symbol: 'CHF', name: 'Swiss Franc', locale: 'de-CH' },
  CNY: { code: 'CNY', symbol: '¥', name: 'Chinese Yuan', locale: 'zh-CN' }
};

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<CurrencyInfo>(CURRENCY_INFO.INR);

  // Load saved currency from localStorage on mount
  useEffect(() => {
    const savedCurrency = localStorage.getItem('preferredCurrency');
    if (savedCurrency && savedCurrency in CURRENCY_INFO) {
      setCurrencyState(CURRENCY_INFO[savedCurrency as CurrencyCode]);
    }
  }, []);

  const setCurrency = (currencyCode: CurrencyCode) => {
    const newCurrency = CURRENCY_INFO[currencyCode];
    setCurrencyState(newCurrency);
    localStorage.setItem('preferredCurrency', currencyCode);
  };

  const formatAmount = (amount: number, options: { compact?: boolean; decimals?: number } = {}): string => {
    const { compact = false, decimals = 2 } = options;
    
    // Convert amount to target currency
    const convertedAmount = amount * EXCHANGE_RATES[currency.code];
    
    // Format based on currency locale
    const formatter = new Intl.NumberFormat(currency.locale, {
      style: 'currency',
      currency: currency.code,
      maximumFractionDigits: decimals,
      notation: compact ? 'compact' : 'standard'
    });

    return formatter.format(convertedAmount);
  };

  const convertFromINR = (amountInINR: number, targetCurrency: CurrencyCode): number => {
    return amountInINR * EXCHANGE_RATES[targetCurrency];
  };

  return (
    <CurrencyContext.Provider value={{
      currency,
      setCurrency,
      formatAmount,
      convertFromINR
    }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};