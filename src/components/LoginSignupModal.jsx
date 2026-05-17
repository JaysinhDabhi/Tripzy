import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTripStore } from '../store/useTripStore';
import { auth } from '../firebase/config';

export default function LoginSignupModal({ isOpen, onClose, afterSuccess }) {
  const { setUser: setContextUser } = useAuth(); // Keep for compatibility if needed elsewhere
  const store = useTripStore();
  
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [contact, setContact] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('input'); // 'input' | 'otp'
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);

  const reset = () => {
    setContact('');
    setName('');
    setOtp('');
    setStep('input');
    setError('');
    setLoading(false);
    setConfirmationResult(null);
  };

  useEffect(() => {
    if (isOpen) {
      reset();
    }
  }, [isOpen, mode]);

  const handleClose = () => {
    reset();
    onClose?.();
  };

  const sendOtp = async () => {
    setError('');
    if (!contact.trim()) {
      setError('Enter a valid Phone Number');
      return;
    }
    
    // For Signup, Name is required
    if (mode === 'signup' && !name.trim()) {
      setError('Enter your Name');
      return;
    }

    setLoading(true);
    try {
      store.addAgentLog(`[Auth] Sending OTP to ${contact}...`);
      const result = await auth.sendSignInLinkToPhone(contact);
      setConfirmationResult(result);
      setStep('otp');
      setOtp('');
    } catch (err) {
      setError('Failed to send OTP. Try again.');
      store.addAgentLog(`[Auth] ✕ Failed to send OTP.`);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    setError('');
    setLoading(true);
    
    if (otp.length < 4) {
      setLoading(false);
      setError('Enter a valid OTP (min 4 digits)');
      return;
    }
    
    try {
      store.addAgentLog(`[Auth] Verifying OTP...`);
      const user = await confirmationResult.confirm(otp);
      
      const userInfo = { ...user, name: mode === 'signup' ? name : 'User' };
      
      // Save to AuthContext and Zustand Store
      setContextUser(userInfo);
      store.setUser(userInfo);
      store.addAgentLog(`[Auth] ✓ User authenticated successfully.`);
      
      reset();
      onClose?.();
      afterSuccess?.();
    } catch (err) {
      setError('Invalid OTP. Please try again.');
      store.addAgentLog(`[Auth] ✕ OTP Verification failed.`);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={handleClose} aria-hidden />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-800">
            Welcome to Tripzy
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {step === 'input' && (
          <div className="flex rounded-lg bg-slate-100 p-1 mb-6">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                mode === 'login' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
               Login
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                mode === 'signup' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Sign Up
            </button>
          </div>
        )}

        {step === 'input' ? (
          <>
            {mode === 'signup' && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-shadow"
                />
              </div>
            )}
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-shadow"
              />
            </div>
            
            <button
              type="button"
              onClick={sendOtp}
              disabled={loading}
              className="w-full bg-brand-dark text-white py-3 rounded-lg font-bold hover:bg-slate-800 transition shadow-md disabled:opacity-50"
            >
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>
            <p className="mt-3 text-xs text-slate-500 text-center">
              Demo: Any phone number, use OTP <span className="font-bold">123456</span>
            </p>
          </>
        ) : (
          <>
            <p className="text-sm text-slate-600 mb-4 text-center">
              We've sent a verification code to <span className="font-semibold text-slate-800">{contact}</span>
            </p>
            <label className="block text-sm font-medium text-slate-700 mb-1">Enter OTP</label>
            <input
              type="text"
              inputMode="numeric"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="123456"
              className="w-full px-4 py-3 text-center text-xl tracking-[0.5em] rounded-lg border border-slate-300 text-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 mb-6 transition-shadow"
              maxLength={6}
            />
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep('input')}
                className="w-1/3 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleVerify}
                disabled={loading || otp.length < 4}
                className="w-2/3 bg-brand-dark text-white py-3 rounded-lg font-bold hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                {loading ? 'Verifying…' : 'Verify & Continue'}
              </button>
            </div>
          </>
        )}

        {error && (
          <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 flex items-center gap-2">
            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p>{error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
