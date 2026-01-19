import React, { useEffect, useState } from 'react';
import { Card } from '../../components/Card';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Target,
  CreditCard as CreditCardIcon,
  Wallet,
  PiggyBank,
  Home
} from 'lucide-react';
import { 
  BankAccount as BankAccountType, 
  CreditCard as CreditCardType, 
  Loan as LoanType, 
  Transaction,
  UserSegment 
} from '../../../database/types';
import { 
  predictFutureExpenses, 
  optimizeCashFlow, 
  suggestCreditImprovements, 
  recommendInvestments 
} from '../../../backend/core/financialEngine';

interface AdvancedInsightsProps {
  accounts: BankAccountType[];
  cards: CreditCardType[];
  loans: LoanType[];
  transactions: Transaction[];
  monthlyIncome: number;
  monthlyExpenses: number;
  segment: UserSegment;
}

export const AdvancedInsights: React.FC<AdvancedInsightsProps> = ({
  accounts,
  cards,
  loans,
  transactions,
  monthlyIncome,
  monthlyExpenses,
  segment
}) => {
  const [predictions, setPredictions] = useState<number[]>([]);
  const [optimizationSuggestions, setOptimizationSuggestions] = useState<string[]>([]);
  const [creditSuggestions, setCreditSuggestions] = useState<{ suggestions: string[], priority: 'high' | 'medium' | 'low' }[]>([]);
  const [investmentRecs, setInvestmentRecs] = useState<{ instrument: string, allocationPercentage: number, rationale: string }[]>([]);

  useEffect(() => {
    // Call the advanced financial functions
    const expensePredictions = predictFutureExpenses(transactions, 3);
    setPredictions(expensePredictions.predictedExpenses);

    const cashflowOptimization = optimizeCashFlow(accounts, transactions, monthlyIncome, monthlyExpenses);
    setOptimizationSuggestions(cashflowOptimization.suggestions);

    const creditImprovements = suggestCreditImprovements(cards, loans, monthlyIncome);
    setCreditSuggestions(creditImprovements);

    const investmentRecommendations = recommendInvestments(
      monthlyIncome - monthlyExpenses, // monthly surplus
      segment === 'student' ? 'conservative' : segment === 'family' ? 'moderate' : 'moderate',
      [] // financial goals could be passed here
    );
    setInvestmentRecs(investmentRecommendations.recommendations);
  }, [accounts, cards, loans, transactions, monthlyIncome, monthlyExpenses, segment]);

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="mt-8">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">AI-Powered Insights</h3>
      
      {/* Prediction and Optimization Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h4 className="font-medium text-gray-900 dark:text-white">Predicted Expenses</h4>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Next 3 months forecast based on historical data</p>
          <div className="text-lg font-bold text-gray-900 dark:text-white">
            {predictions.length > 0 ? 
              `${formatCurrency(predictions[0])}, ${formatCurrency(predictions[1])}, ${formatCurrency(predictions[2])}`
              : 'Processing...'}
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-5 h-5 text-green-600 dark:text-green-400" />
            <h4 className="font-medium text-gray-900 dark:text-white">Optimization Suggestions</h4>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Tips to optimize your cash flow</p>
          <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
            {optimizationSuggestions.length > 0 ? 
              optimizationSuggestions.map((suggestion, index) => (
                <li key={index}>• {suggestion}</li>
              )) :
              <li>• No suggestions available yet</li>
            }
          </ul>
        </Card>
      </div>
      
      {/* Credit and Investment Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <CreditCardIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h4 className="font-medium text-gray-900 dark:text-white">Credit Score Improvements</h4>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Actions to improve your credit health</p>
          <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
            {creditSuggestions.length > 0 ? 
              creditSuggestions.flatMap((group, index) => 
                group.suggestions.map((suggestion, sugIndex) => (
                  <li key={`${index}-${sugIndex}`}>
                    {group.priority === 'high' ? '🔴 ' : group.priority === 'medium' ? '🟡 ' : '🟢 '}
                    {suggestion}
                  </li>
                ))
              ) :
              <li>• No credit improvement suggestions available</li>
            }
          </ul>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <PiggyBank className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            <h4 className="font-medium text-gray-900 dark:text-white">Investment Recommendations</h4>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Personalized investment suggestions</p>
          <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
            {investmentRecs.length > 0 ? 
              investmentRecs.map((rec, index) => (
                <li key={index}>
                  • <span className="font-medium">{rec.instrument}</span>: {rec.allocationPercentage}% - {rec.rationale}
                </li>
              )) :
              <li>• Investment recommendations will appear after analysis</li>
            }
          </ul>
        </Card>
      </div>
    </div>
  );
};