
import { BankAccount, CreditCard, Loan, Insight, FinancialHealthStatus, Transaction } from '../../database/types';

/**
 * UTILITY: Parse currency string to number safely
 */
const parseCurrency = (value: string): number => {
  if (!value) return 0;
  return parseFloat(value.replace(/[^0-9.-]+/g, ''));
};

/**
 * 1. Calculate Monthly Cashflow
 * Derived from inflows (Credits) vs outflows (Debits)
 */
export const calculateMonthlyCashflow = (
  monthlyIncome: number,
  monthlyExpense: number
): number => {
  return monthlyIncome - monthlyExpense;
};

/**
 * 2. Calculate Fixed Obligation to Income Ratio (FOIR)
 * (Total EMI + Rent) / Total Monthly Income
 */
export const calculateFixedObligationRatio = (
  loans: Loan[],
  monthlyIncome: number
): { ratio: number; confidence: number } => {
  if (monthlyIncome <= 0) return { ratio: 0, confidence: 0 };

  let totalEMI = 0;
  let dataConfidenceAccumulator = 0;

  loans.forEach(loan => {
    const emi = parseCurrency(loan.emi);
    totalEMI += emi;
    dataConfidenceAccumulator += (loan.reliabilityScore || 0.5);
  });

  const avgConfidence = loans.length > 0 ? dataConfidenceAccumulator / loans.length : 0;
  const ratio = (totalEMI / monthlyIncome) * 100;

  return { ratio, confidence: avgConfidence };
};

/**
 * 3. Calculate Liquidity Buffer
 * Liquid Assets / Monthly Expenses
 * Result: Months of survival
 */
export const calculateLiquidityBuffer = (
  accounts: BankAccount[],
  monthlyExpense: number
): { months: number; confidence: number } => {
  if (monthlyExpense <= 0) return { months: 0, confidence: 0 };

  let liquidCash = 0;
  let confidenceAcc = 0;

  accounts.forEach(acc => {
    // Only count Savings and Current as liquid
    if (acc.type === 'Savings' || acc.type === 'Current' || acc.type === 'Wallet') {
      liquidCash += parseCurrency(acc.balance);
      confidenceAcc += (acc.reliabilityScore || 0.5);
    }
  });

  const avgConfidence = accounts.length > 0 ? confidenceAcc / accounts.length : 0;
  const months = liquidCash / monthlyExpense;

  return { months, confidence: avgConfidence };
};

/**
 * 4. Calculate Credit Utilization
 * Total Used Credit / Total Limit
 */
export const calculateCreditUtilization = (
  cards: CreditCard[]
): { utilization: number; confidence: number } => {
  if (cards.length === 0) return { utilization: 0, confidence: 0 };

  let totalLimit = 0;
  let totalUsed = 0;
  let confidenceAcc = 0;

  cards.forEach(card => {
    totalLimit += parseCurrency(card.totalLimit);
    totalUsed += parseCurrency(card.usedAmount);
    confidenceAcc += (card.reliabilityScore || 0.5);
  });

  if (totalLimit === 0) return { utilization: 0, confidence: 0 };

  return {
    utilization: (totalUsed / totalLimit) * 100,
    confidence: confidenceAcc / cards.length
  };
};

/**
 * CORE ENGINE: Generate Insights
 */
export const generateInsights = (
  accounts: BankAccount[],
  loans: Loan[],
  cards: CreditCard[],
  monthlyIncome: number,
  monthlyExpense: number
): { insights: Insight[], health: FinancialHealthStatus } => {
  
  const insights: Insight[] = [];
  let healthScore = 100; // Start perfect, deduct based on risks

  // 1. Analyze Liquidity
  const liquidity = calculateLiquidityBuffer(accounts, monthlyExpense);
  if (liquidity.confidence > 0.5) {
    if (liquidity.months < 1) {
      healthScore -= 30;
      insights.push({
        id: 'liq-crit',
        title: 'Critical Liquidity Risk',
        explanation: `You have less than 1 month (approx ${liquidity.months.toFixed(1)} months) of expenses in liquid cash. This creates high risk during emergencies.`,
        type: 'CRITICAL',
        dataUsed: accounts.map(a => a.name),
        confidence: liquidity.confidence,
        safeNextStep: 'Prioritize building an emergency fund. Review "Savings" in Accounts.',
        limitations: 'Assumes all linked Savings accounts represent total liquid cash.'
      });
    } else if (liquidity.months < 3) {
      healthScore -= 10;
      insights.push({
        id: 'liq-warn',
        title: 'Low Emergency Fund',
        explanation: `Your liquidity buffer covers ${liquidity.months.toFixed(1)} months. Experts recommend 6 months.`,
        type: 'WARNING',
        dataUsed: accounts.map(a => a.name),
        confidence: liquidity.confidence,
        safeNextStep: 'Consider moving surplus from investments to savings temporarily.',
        limitations: 'Does not account for liquidatable investments like FDs.'
      });
    }
  }

  // 2. Analyze Debt (FOIR)
  const foir = calculateFixedObligationRatio(loans, monthlyIncome);
  if (foir.confidence > 0.5) {
    if (foir.ratio > 50) {
      healthScore -= 25;
      insights.push({
        id: 'debt-high',
        title: 'High EMI Burden',
        explanation: `50% of your detected income goes to EMIs. This is above the recommended 40% limit.`,
        type: 'CRITICAL',
        dataUsed: loans.map(l => l.name),
        confidence: foir.confidence,
        safeNextStep: 'Avoid new credit lines. Review Loan details for foreclosure options.',
        limitations: 'Income estimated from recent credits. May not include cash income.'
      });
    }
  }

  // 3. Analyze Credit Utilization
  const credit = calculateCreditUtilization(cards);
  if (credit.confidence > 0.5) {
    if (credit.utilization > 30) {
      healthScore -= 15;
      insights.push({
        id: 'credit-util',
        title: 'High Credit Utilization',
        explanation: `You are using ${credit.utilization.toFixed(0)}% of your credit limit. This may negatively impact your credit score.`,
        type: 'WARNING',
        dataUsed: cards.map(c => c.name),
        confidence: credit.confidence,
        safeNextStep: 'Try to pay down credit card balances before the due date.',
        limitations: 'Based only on linked credit cards via Account Aggregator.'
      });
    }
  }

  // 4. Data Freshness / Stale Data Check
  const staleAccounts = accounts.filter(a => a.reliabilityScore < 0.6);
  if (staleAccounts.length > 0) {
    insights.push({
      id: 'stale-data',
      title: 'Update Consent for Accuracy',
      explanation: `Data for ${staleAccounts.length} accounts is older than 30 days or manually entered.`,
      type: 'INFO',
      dataUsed: staleAccounts.map(a => a.name),
      confidence: 1.0,
      safeNextStep: 'Go to Consent Manager to renew expired connections.',
      limitations: 'Insights generated on stale data may not reflect current reality.'
    });
  }

  // Determine Overall Status
  let status: FinancialHealthStatus['status'] = 'UNKNOWN';
  if (insights.length === 0 && accounts.length === 0) {
    status = 'UNKNOWN';
  } else if (healthScore > 80) {
    status = 'HEALTHY';
  } else if (healthScore > 50) {
    status = 'CAUTION';
  } else {
    status = 'AT_RISK';
  }

  return {
    insights: insights.sort((a, b) => {
      const severityMap = { 'CRITICAL': 0, 'WARNING': 1, 'INFO': 2, 'POSITIVE': 3 };
      return severityMap[a.type] - severityMap[b.type];
    }),
    health: {
      status,
      score: healthScore,
      mainDriver: insights.length > 0 ? insights[0].title : 'Stable Financial Profile'
    }
  };
};

/**
 * ADVANCED FEATURE: Predictive Analytics
 * Forecast future expenses based on historical patterns
 */
export const predictFutureExpenses = (
  transactions: Transaction[],
  monthsToForecast: number = 3
): { predictedExpenses: number[], confidence: number } => {
  // Group transactions by month and category
  const monthlyExpenses: { [month: string]: number } = {};
  
  transactions
    .filter(t => t.type === 'debit' || parseFloat(t.amount) < 0) // Filter expenses
    .forEach(transaction => {
      const month = `${transaction.date.substring(0, 7)}`; // YYYY-MM
      monthlyExpenses[month] = (monthlyExpenses[month] || 0) + Math.abs(parseCurrency(transaction.amount.toString()));
    });
  
  // Convert to array of monthly values
  const monthlyValues = Object.values(monthlyExpenses);
  
  if (monthlyValues.length < 2) {
    return { predictedExpenses: Array(monthsToForecast).fill(0), confidence: 0 };
  }
  
  // Simple linear regression for prediction
  const n = monthlyValues.length;
  let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
  
  monthlyValues.forEach((y, x) => {
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumXX += x * x;
  });
  
  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  
  // Generate predictions
  const predictions: number[] = [];
  for (let i = 0; i < monthsToForecast; i++) {
    const nextMonthIndex = monthlyValues.length + i;
    const predictedValue = slope * nextMonthIndex + intercept;
    predictions.push(Math.max(0, predictedValue)); // Ensure non-negative
  }
  
  // Confidence based on data variability
  const variance = monthlyValues.reduce((acc, val, idx) => {
    const predicted = slope * idx + intercept;
    return acc + Math.pow(val - predicted, 2);
  }, 0) / n;
  
  const confidence = Math.max(0, 1 - (variance / Math.pow(Math.max(...monthlyValues), 0.5)));
  
  return { predictedExpenses: predictions, confidence };
};

/**
 * ADVANCED FEATURE: Cash Flow Optimization
 * Identify optimal timing for bill payments and investments
 */
export const optimizeCashFlow = (
  accounts: BankAccount[],
  transactions: Transaction[],
  monthlyIncome: number,
  monthlyExpenses: number
): { suggestions: string[], confidence: number } => {
  const suggestions: string[] = [];
  
  // Analyze account balances
  const totalBalance = accounts.reduce((sum, acc) => sum + parseCurrency(acc.balance), 0);
  const liquidBalance = accounts
    .filter(acc => ['Savings', 'Current'].includes(acc.type))
    .reduce((sum, acc) => sum + parseCurrency(acc.balance), 0);
  
  // Suggest optimal allocation
  if (liquidBalance < monthlyExpenses * 3) {
    suggestions.push(`Maintain at least ₹${(monthlyExpenses * 3).toFixed(0)} as emergency fund`);
  }
  
  if (totalBalance > monthlyExpenses * 6) {
    suggestions.push(`Consider investing excess funds beyond emergency reserve`);
  }
  
  // Analyze spending patterns
  const expenseCategories: { [category: string]: number } = {};
  transactions
    .filter(t => t.type === 'debit')
    .forEach(t => {
      const category = t.category || 'Uncategorized';
      expenseCategories[category] = (expenseCategories[category] || 0) + Math.abs(parseCurrency(t.amount.toString()));
    });
  
  // Identify high-spending categories
  const sortedCategories = Object.entries(expenseCategories)
    .sort((a, b) => b[1] - a[1]);
  
  if (sortedCategories.length > 0 && sortedCategories[0][1] > monthlyExpenses * 0.3) {
    suggestions.push(`Consider reviewing ${sortedCategories[0][0]} expenses (₹${sortedCategories[0][1].toFixed(0)})`);
  }
  
  return {
    suggestions,
    confidence: Math.min(1, suggestions.length * 0.2 + 0.5)
  };
};

/**
 * ADVANCED FEATURE: Credit Score Improvement Suggestions
 */
export const suggestCreditImprovements = (
  cards: CreditCard[],
  loans: Loan[],
  monthlyIncome: number
): { suggestions: string[], priority: 'high' | 'medium' | 'low' }[] => {
  const suggestions: { suggestions: string[], priority: 'high' | 'medium' | 'low' }[] = [];
  
  // Analyze credit utilization
  const creditUtilization = calculateCreditUtilization(cards);
  if (creditUtilization.utilization > 30) {
    suggestions.push({
      suggestions: [`Pay down credit card balances to reduce utilization below 30%`],
      priority: 'high'
    });
  }
  
  // Analyze loan repayment patterns
  const overdueLoans = loans.filter(loan => loan.status === 'Overdue');
  if (overdueLoans.length > 0) {
    suggestions.push({
      suggestions: [`Clear ${overdueLoans.length} overdue loan${overdueLoans.length > 1 ? 's' : ''} immediately`],
      priority: 'high'
    });
  }
  
  // Payment history suggestions
  suggestions.push({
    suggestions: [
      'Always pay at least minimum amount due on time',
      'Set up auto-debit for due dates',
      'Keep old credit accounts open to maintain credit history'
    ],
    priority: 'medium'
  });
  
  return suggestions;
};

/**
 * ADVANCED FEATURE: Investment Recommendations
 */
export const recommendInvestments = (
  monthlySurplus: number,
  riskProfile: 'conservative' | 'moderate' | 'aggressive',
  financialGoals: { name: string, targetAmount: number, targetDate: string }[]
): { recommendations: { instrument: string, allocationPercentage: number, rationale: string }[] } => {
  const recommendations = [];
  
  if (monthlySurplus <= 0) {
    return { recommendations: [] };
  }
  
  // Emergency fund first
  recommendations.push({
    instrument: 'Liquid Funds/Savings Account',
    allocationPercentage: 25,
    rationale: 'Maintain 3-6 months of expenses as emergency fund'
  });
  
  // Based on risk profile
  switch (riskProfile) {
    case 'conservative':
      recommendations.push(
        { instrument: 'Fixed Deposits', allocationPercentage: 30, rationale: 'Guaranteed returns with low risk' },
        { instrument: 'Debt Mutual Funds', allocationPercentage: 25, rationale: 'Better returns than FDs with moderate risk' },
        { instrument: 'Government Bonds', allocationPercentage: 20, rationale: 'Safe investment with assured returns' }
      );
      break;
      
    case 'moderate':
      recommendations.push(
        { instrument: 'Balanced Mutual Funds', allocationPercentage: 40, rationale: 'Mix of equity and debt for balanced growth' },
        { instrument: 'Large Cap Equity Funds', allocationPercentage: 25, rationale: 'Lower volatility with steady growth' },
        { instrument: 'Debt Funds', allocationPercentage: 35, rationale: 'Stability with moderate returns' }
      );
      break;
      
    case 'aggressive':
      recommendations.push(
        { instrument: 'Equity Mutual Funds', allocationPercentage: 50, rationale: 'Higher returns potential with higher risk' },
        { instrument: 'Small/Mid Cap Funds', allocationPercentage: 30, rationale: 'Growth potential in emerging companies' },
        { instrument: 'ELSS Tax Saving Funds', allocationPercentage: 20, rationale: 'Tax benefits with equity exposure' }
      );
      break;
  }
  
  return { recommendations };
};
