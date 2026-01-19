
import React from 'react';
import { Insight } from '../../../database/types';
import { AlertTriangle, CheckCircle, Info, ShieldAlert } from 'lucide-react';

interface InsightCardProps {
  insight: Insight;
  onAction?: () => void;
}

export const InsightCard: React.FC<InsightCardProps> = ({ insight, onAction }) => {
  
  const getStyle = (type: Insight['type']) => {
    switch(type) {
      case 'CRITICAL': return { border: 'border-l-4 border-l-red-500', bg: 'bg-red-50 dark:bg-red-900/10', icon: ShieldAlert, iconColor: 'text-red-600 dark:text-red-400' };
      case 'WARNING': return { border: 'border-l-4 border-l-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/10', icon: AlertTriangle, iconColor: 'text-orange-600 dark:text-orange-400' };
      case 'POSITIVE': return { border: 'border-l-4 border-l-green-500', bg: 'bg-green-50 dark:bg-green-900/10', icon: CheckCircle, iconColor: 'text-green-600 dark:text-green-400' };
      default: return { border: 'border-l-4 border-l-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/10', icon: Info, iconColor: 'text-blue-600 dark:text-blue-400' };
    }
  };

  const style = getStyle(insight.type);
  const Icon = style.icon;

  return (
    <div className={`p-5 rounded-r-xl border border-gray-200 dark:border-gray-800 ${style.border} ${style.bg} mb-4 transition-all`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 mt-0.5 ${style.iconColor} shrink-0`} />
        <div className="flex-1">
          <h4 className="font-bold text-gray-900 dark:text-white text-base">{insight.title}</h4>
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1 leading-relaxed">
            {insight.explanation}
          </p>
          
          <div className="mt-3 flex flex-wrap gap-2">
            <div className="text-[10px] font-semibold bg-white dark:bg-black/20 px-2 py-1 rounded text-gray-500 uppercase tracking-wide">
              Data: {insight.dataUsed.length > 2 ? `${insight.dataUsed.length} Sources` : insight.dataUsed.join(', ')}
            </div>
            {insight.confidence < 0.8 && (
               <div className="text-[10px] font-semibold bg-white dark:bg-black/20 px-2 py-1 rounded text-orange-600 dark:text-orange-400 uppercase tracking-wide">
                 Low Confidence (Partial Data)
               </div>
            )}
          </div>

          <div className="mt-3 pt-3 border-t border-black/5 dark:border-white/5">
             <div className="flex items-start gap-2">
                <div className="w-1 h-1 bg-indigo-500 rounded-full mt-1.5"></div>
                <p className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
                    Safe Next Step: {insight.safeNextStep}
                </p>
             </div>
             {insight.limitations && (
                <p className="text-[10px] text-gray-400 mt-1 ml-3 italic">
                   Note: {insight.limitations}
                </p>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};
