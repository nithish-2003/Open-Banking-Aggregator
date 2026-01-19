
import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ScreenName } from '../../database/types';
import { CONSENTS } from '../../database/constants';
import { ArrowLeft, CheckCircle2, Clock, XCircle, Shield, AlertTriangle, Plus } from 'lucide-react';

interface ConsentManagerProps {
  onNavigate: (screen: ScreenName) => void;
}

export const ConsentManager: React.FC<ConsentManagerProps> = ({ onNavigate }) => {
  
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'ACTIVE': return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-500/10 border-green-200 dark:border-green-500/20';
      case 'EXPIRED': return 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/20';
      case 'REVOKED': return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border-red-200 dark:border-red-500/20';
      default: return 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-500/10';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'ACTIVE': return <CheckCircle2 className="w-4 h-4" />;
      case 'EXPIRED': return <Clock className="w-4 h-4" />;
      case 'REVOKED': return <XCircle className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <button 
        onClick={() => onNavigate('dashboard')} 
        className="flex items-center text-sm font-medium text-gray-900 dark:text-white mb-2 hover:opacity-80 transition-opacity"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Dashboard
      </button>

      {/* Header / Value Prop */}
      <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
             <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Shield className="w-6 h-6" />
             </div>
             <h1 className="text-xl font-bold">Consent Control Center</h1>
          </div>
          <p className="text-indigo-100 max-w-xl text-sm leading-relaxed opacity-90">
            You are in full control. WealthTrack only accesses data you explicitly approve via the Account Aggregator framework. 
            We do not store your banking passwords. Access is read-only and can be revoked at any time.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
         <h2 className="text-lg font-bold text-gray-900 dark:text-white">Active Connections</h2>
         <Button variant="outline" className="text-sm py-2">
            <Plus className="w-4 h-4 mr-2" /> Connect New Bank
         </Button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {CONSENTS.map((consent) => (
          <Card key={consent.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
               {/* Institution Icon Placeholder */}
               <div className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center font-bold text-gray-600 dark:text-gray-300 text-lg">
                  {consent.fipName.charAt(0)}
               </div>
               
               <div>
                 <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-gray-900 dark:text-white">{consent.fipName}</h3>
                    <div className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(consent.status)}`}>
                        {getStatusIcon(consent.status)}
                        <span>{consent.status}</span>
                    </div>
                 </div>
                 
                 <div className="flex flex-wrap gap-y-1 gap-x-4 text-xs text-gray-500 dark:text-gray-400 mt-2">
                    <p>
                        <span className="font-medium text-gray-700 dark:text-gray-300">Sharing:</span> {consent.dataTypes.join(', ')}
                    </p>
                    <p>
                        <span className="font-medium text-gray-700 dark:text-gray-300">Purpose:</span> {consent.purpose}
                    </p>
                    <p>
                        <span className="font-medium text-gray-700 dark:text-gray-300">Expires:</span> {consent.expiryDate}
                    </p>
                 </div>
               </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto mt-2 md:mt-0 pt-4 md:pt-0 border-t border-gray-100 dark:border-gray-800 md:border-0">
               {consent.status === 'ACTIVE' ? (
                   <>
                     <div className="text-right mr-2 hidden md:block">
                        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Last Fetched</p>
                        <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{consent.lastFetched}</p>
                     </div>
                     <button className="flex-1 md:flex-none px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors font-medium border border-transparent hover:border-red-100 dark:hover:border-red-900">
                        Revoke Access
                     </button>
                   </>
               ) : (
                   <button className="flex-1 md:flex-none px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium">
                        Renew Consent
                   </button>
               )}
            </div>
          </Card>
        ))}
      </div>
      
      {/* Audit Log Hint */}
      <div className="text-center py-8">
          <p className="text-sm text-gray-400">
             Your consent history and data fetch logs are immutable and available for audit. <br/>
             <span className="text-indigo-500 cursor-pointer hover:underline">View detailed audit logs</span>
          </p>
      </div>
    </div>
  );
};
