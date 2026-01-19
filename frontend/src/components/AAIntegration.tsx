import React, { useState } from 'react';
import { Card } from '../../components/Card';
import { 
  Shield, 
  Link as LinkIcon, 
  CheckCircle, 
  Clock, 
  XCircle, 
  AlertTriangle,
  Building,
  IndianRupee
} from 'lucide-react';
import { Consent } from '../../../database/types';

interface AAIntegrationProps {
  consents: Consent[];
  onAddConsent: () => void;
  onRenewConsent: (id: string) => void;
  onRevokeConsent: (id: string) => void;
}

export const AAIntegration: React.FC<AAIntegrationProps> = ({
  consents,
  onAddConsent,
  onRenewConsent,
  onRevokeConsent
}) => {
  const [selectedAA, setSelectedAA] = useState<string | null>(null);
  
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
      case 'ACTIVE': return <CheckCircle className="w-4 h-4" />;
      case 'EXPIRED': return <Clock className="w-4 h-4" />;
      case 'REVOKED': return <XCircle className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              <Shield className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold">Account Aggregator</h1>
          </div>
          <p className="text-indigo-100 max-w-xl text-sm leading-relaxed opacity-90">
            Connect your financial accounts securely via India's Account Aggregator framework. 
            We never store your banking credentials. Access is read-only and can be revoked at any time.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">Connected Institutions</h2>
        <button 
          onClick={onAddConsent}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium text-sm"
        >
          <LinkIcon className="w-4 h-4" /> Connect New
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {consents.length > 0 ? (
          consents.map((consent) => (
            <Card key={consent.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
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
                    <button 
                      onClick={() => onRevokeConsent(consent.id)}
                      className="flex-1 md:flex-none px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors font-medium border border-transparent hover:border-red-100 dark:hover:border-red-900"
                    >
                      Revoke Access
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => onRenewConsent(consent.id)}
                    className="flex-1 md:flex-none px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium"
                  >
                    Renew Consent
                  </button>
                )}
              </div>
            </Card>
          ))
        ) : (
          <Card className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-indigo-50 dark:bg-indigo-500/10 rounded-full flex items-center justify-center mb-4">
              <LinkIcon className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="font-medium text-gray-900 dark:text-white mb-1">No connected institutions</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              Connect your bank accounts to get started with financial aggregation
            </p>
            <button 
              onClick={onAddConsent}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium text-sm"
            >
              Connect Account
            </button>
          </Card>
        )}
      </div>
      
      {/* AA Selector */}
      <div className="mt-6">
        <h3 className="text-md font-semibold text-gray-900 dark:text-white mb-3">Available Account Aggregators</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { id: 'finvu', name: 'Finvu', logo: 'F' },
            { id: 'cookiejar', name: 'Cookiejar', logo: 'C' },
            { id: 'cams', name: 'CAMS', logo: 'C' },
            { id: 'perfios', name: 'Perfios', logo: 'P' }
          ].map(aa => (
            <button
              key={aa.id}
              onClick={() => setSelectedAA(aa.id)}
              className={`p-3 rounded-xl border flex flex-col items-center justify-center ${
                selectedAA === aa.id 
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300' 
                  : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50'
              }`}
            >
              <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mb-2 font-bold text-indigo-700 dark:text-indigo-300">
                {aa.logo}
              </div>
              <span className="text-xs font-medium">{aa.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};