import React from 'react';
import { Briefcase, GraduationCap, Users, ArrowLeft } from 'lucide-react';
import { ScreenName, UserSegment } from '../types';

interface SegmentsProps {
  onNavigate: (screen: ScreenName) => void;
  setSegment: (segment: UserSegment) => void;
  currentSegment: UserSegment;
}

export const Segments: React.FC<SegmentsProps> = ({ onNavigate, setSegment, currentSegment }) => {
  const segments: {id: UserSegment; title: string; desc: string; icon: any}[] = [
    { 
      id: 'pro', 
      title: 'Young Professional', 
      desc: 'Track investments, manage loans, optimize credit cards', 
      icon: Briefcase,
    },
    { 
      id: 'student', 
      title: 'Early Earner / Student', 
      desc: 'Simple budgeting, savings goals, student deals', 
      icon: GraduationCap,
    },
    { 
      id: 'family', 
      title: 'Family Protector', 
      desc: 'Family finances, insurance, retirement planning', 
      icon: Users,
    },
  ];

  const handleSelect = (id: UserSegment) => {
    setSegment(id);
    onNavigate('dashboard');
  };

  return (
    <div className="max-w-2xl mx-auto pt-10 px-4">
      <div className="mb-8 flex items-center gap-4">
        <button onClick={() => onNavigate('onboarding_bio')} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full text-gray-900 dark:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Back</h1>
      </div>
      
      <div className="bg-white dark:bg-[#151A23] p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 transition-colors duration-200">
        <h2 className="text-lg font-bold mb-1 text-gray-900 dark:text-white">Change Your Segment</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Select the profile that best describes your current financial needs</p>

        <div className="space-y-4">
          {segments.map((seg) => {
            const isCurrent = currentSegment === seg.id;
            return (
              <div 
                key={seg.id}
                onClick={() => handleSelect(seg.id)}
                className={`p-5 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-4 ${
                  isCurrent 
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-500/10' 
                    : 'border-gray-200 dark:border-gray-800 hover:border-gray-400 dark:hover:border-gray-600 bg-gray-50 dark:bg-[#0B0E14]'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  isCurrent ? 'bg-indigo-600 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-500'
                }`}>
                  <seg.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                      <h3 className={`font-semibold ${isCurrent ? 'text-indigo-700 dark:text-indigo-400' : 'text-gray-900 dark:text-white'}`}>
                      {seg.title}
                      </h3>
                      {isCurrent && (
                          <span className="bg-indigo-600 dark:bg-indigo-500 text-white text-[10px] px-2 py-0.5 rounded-full font-medium">Current</span>
                      )}
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{seg.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};