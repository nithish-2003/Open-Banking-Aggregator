import React, { useState } from 'react';
import { Wallet, Smartphone, Shield, Fingerprint, Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { ScreenName } from '../types';

interface OnboardingProps {
  step: ScreenName;
  onNavigate: (screen: ScreenName) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ step, onNavigate }) => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPin, setShowPin] = useState(false);

  // -- Phone Input Screen --
  if (step === 'onboarding_phone') {
    return (
      <div className="w-full max-w-md bg-white dark:bg-[#151A23] p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 text-center transition-colors duration-200">
        <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-600/20 dark:shadow-indigo-900/40">
          <Wallet className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Welcome to WealthTrack</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">Your comprehensive finance manager</p>
        
        <div className="text-left mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-400 mb-2">Phone Number</label>
          <div className="relative flex items-center">
            {/* Country Code Prefix */}
            <div className="absolute left-4 flex items-center pointer-events-none">
                <span className="text-gray-900 dark:text-white font-medium">+91</span>
                <div className="h-4 w-[1px] bg-gray-300 dark:bg-gray-700 mx-3"></div>
            </div>
            
            <input 
              type="tel" 
              className="w-full pl-20 pr-10 py-3 bg-gray-50 dark:bg-[#0B0E14] border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600"
              placeholder="00000 00000"
              value={phone}
              onChange={(e) => {
                  // Only allow digits
                  const val = e.target.value.replace(/\D/g, '');
                  // Limit to 10 digits
                  if (val.length <= 10) {
                      setPhone(val);
                  }
              }}
            />
            <Smartphone className="absolute right-3 w-5 h-5 text-gray-400 dark:text-gray-500" />
          </div>
          <p className="text-xs text-gray-500 mt-2 text-right">
              {phone.length}/10 digits
          </p>
        </div>

        <Button 
          fullWidth 
          onClick={() => onNavigate('onboarding_otp')} 
          disabled={phone.length !== 10}
        >
          Continue <ArrowRight className="inline ml-2 w-4 h-4" />
        </Button>
      </div>
    );
  }

  // -- OTP Screen --
  if (step === 'onboarding_otp') {
    const handleOtpChange = (element: HTMLInputElement, index: number) => {
        const val = element.value;
        if (isNaN(Number(val))) return;

        const newOtp = [...otp];
        // Take only the last entered character
        newOtp[index] = val.substring(val.length - 1);
        setOtp(newOtp);

        // Focus next input if value exists
        if (val && index < 3) {
            const nextInput = document.getElementById(`otp-${index + 1}`);
            nextInput?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace') {
            if (!otp[index] && index > 0) {
                // If empty and backspace pressed, move to previous
                const prevInput = document.getElementById(`otp-${index - 1}`);
                prevInput?.focus();
            }
        }
    };

    return (
      <div className="w-full max-w-md bg-white dark:bg-[#151A23] p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 text-center transition-colors duration-200">
        <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-600/20 dark:shadow-indigo-900/40">
          <Wallet className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Verification</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-1">Enter the code sent to your phone</p>
        <p className="text-xs text-gray-500 dark:text-gray-500 mb-8">+91 {phone}</p>
        
        <div className="flex gap-3 mb-8 justify-center">
          {[0, 1, 2, 3].map((idx) => (
            <input 
              key={idx}
              id={`otp-${idx}`}
              type="text" 
              inputMode="numeric"
              maxLength={1}
              className="w-14 h-14 text-center text-xl bg-gray-50 dark:bg-[#0B0E14] border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none text-gray-900 dark:text-white font-bold transition-colors"
              value={otp[idx]}
              onChange={(e) => handleOtpChange(e.target, idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              onFocus={(e) => e.target.select()}
            />
          ))}
        </div>

        <div className="flex gap-4">
          <Button variant="outline" fullWidth onClick={() => onNavigate('onboarding_phone')}>
            <ArrowLeft className="inline mr-2 w-4 h-4" /> Back
          </Button>
          <Button fullWidth onClick={() => onNavigate('onboarding_pin')} disabled={otp.join('').length !== 4}>
            Verify
          </Button>
        </div>
      </div>
    );
  }

  // -- PIN Creation Screen --
  if (step === 'onboarding_pin') {
    return (
      <div className="w-full max-w-md bg-white dark:bg-[#151A23] p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 text-center transition-colors duration-200">
        <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-600/20 dark:shadow-indigo-900/40">
          <Shield className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Secure Your App</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">Set up a PIN for quick access</p>
        
        <div className="text-left mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-400 mb-2">Create 4-Digit PIN</label>
          <div className="relative">
            <input 
              type={showPin ? "text" : "password"}
              maxLength={4}
              className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0E14] border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 transition-colors"
              placeholder="Enter PIN"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
            />
            <button onClick={() => setShowPin(!showPin)} className="absolute right-3 top-3.5 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300">
              {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="text-left mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-400 mb-2">Confirm PIN</label>
          <input 
            type="password"
            maxLength={4}
            className="w-full px-4 py-3 bg-gray-50 dark:bg-[#0B0E14] border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 transition-colors"
            placeholder="Re-enter PIN"
            value={confirmPin}
            onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
          />
        </div>

        <div className="flex gap-4">
          <Button variant="outline" fullWidth onClick={() => onNavigate('onboarding_otp')}>
            Back
          </Button>
          <Button fullWidth onClick={() => onNavigate('onboarding_bio')} disabled={pin.length !== 4 || pin !== confirmPin}>
            Continue
          </Button>
        </div>
      </div>
    );
  }

  // -- Biometric Screen --
  if (step === 'onboarding_bio') {
    return (
      <div className="w-full max-w-md bg-white dark:bg-[#151A23] p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 text-center transition-colors duration-200">
        <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-600/20 dark:shadow-indigo-900/40">
          <Fingerprint className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Biometric Login</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">Enable fingerprint for faster access</p>

        <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 mb-8 flex items-center justify-between bg-gray-50 dark:bg-[#0B0E14] transition-colors">
           <div>
             <h3 className="text-sm font-semibold text-gray-900 dark:text-white text-left">Enable Biometric</h3>
             <p className="text-xs text-gray-500">Use fingerprint for quick login</p>
           </div>
           <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 border-gray-300 dark:border-gray-700 appearance-none cursor-pointer"/>
                <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 dark:bg-gray-700 cursor-pointer"></label>
            </div>
        </div>
        
        <Button fullWidth onClick={() => onNavigate('segment_select')} className="bg-indigo-600 hover:bg-indigo-500">
           Complete Setup
        </Button>
      </div>
    );
  }

  return null;
};