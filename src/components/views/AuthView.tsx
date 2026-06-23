import React, { useState } from 'react';
import { 
  Lock, 
  Mail, 
  ArrowRight, 
  LogOut, 
  ShieldAlert, 
  Sparkles, 
  CheckCircle,
  Eye,
  EyeOff,
  UserCheck
} from 'lucide-react';
import { Company, Currency } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { showToast } from '../../lib/toast';

interface AuthViewProps {
  userEmail: string;
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  onLoginSuccess: (email: string) => void;
}

export default function AuthView({ userEmail, isAuthenticated, setIsAuthenticated, onLoginSuccess }: AuthViewProps) {
  const [emailInput, setEmailInput] = useState(userEmail || '');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) {
      setErrorMessage(' C-suite mail address required.');
      return;
    }
    if (passwordInput.length < 4) {
      setErrorMessage('Passcode key must hold at least 4 entries.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);
    
    // Simulating secure cloud authentication sweep
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess(emailInput);
      setIsAuthenticated(true);
    }, 1200);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setPasswordInput('');
    showToast('Security session terminated. De-authorizing API credentials.', 'info');
  };

  return (
    <div className="max-w-md mx-auto w-full py-8 animate-slice-left" id="auth-view-panel">
      
      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          /* Sign In Card */
          <motion.div
            key="signin-card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-[#121212] border border-[#242424] rounded-3xl p-8 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[90px] pointer-events-none" />

            <div className="text-center mb-8">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mx-auto mb-4 text-[#3772FF]">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">Security Sign-In</h3>
              <p className="text-xs text-neutral-500 mt-1.5 leading-normal">
                Enter your CFO credentials to read real-time Stripe ledger metrics.
              </p>
            </div>

            <form onSubmit={handleSignIn} className="space-y-4">
              {errorMessage && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-xs text-red-500 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div>
                <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">CFO Email Address</label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3.5 w-4 h-4 text-neutral-500" />
                  <input 
                    type="email" 
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="e.g. administrator@enterprise.io"
                    required
                    className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white pl-10 pr-4 py-3 rounded-xl outline-none focus:border-[#4F8CFF] transition-all font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 font-bold uppercase block mb-1">Workspace Passcode</label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 w-4 h-4 text-neutral-500" />
                  <input 
                    type={showPassword ? 'text' : 'password'} 
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="w-full bg-[#0A0A0A] border border-[#242424] text-xs text-white pl-10 pr-10 py-3 rounded-xl outline-none focus:border-[#4F8CFF] transition-all font-mono"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 p-1 text-neutral-500 hover:text-white cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-between px-5 py-3.5 bg-[#3772FF] hover:bg-blue-600 rounded-xl text-xs font-bold text-white transition-all cursor-pointer disabled:opacity-5"
              >
                <span>{isSubmitting ? 'Verifying session key-chain...' : 'Establish Secure Connection'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <span className="text-[9.5px] font-medium text-neutral-500 block text-center mt-6 uppercase leading-none">
              TLS 1.3 Certified Session Ledger Buffer
            </span>

          </motion.div>
        ) : (
          /* Sign Out State card */
          <motion.div
            key="signout-card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-[#121212] border border-[#242424] rounded-3xl p-8 shadow-2xl text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none" />

            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto mb-4 text-emerald-400">
              <UserCheck className="w-5 h-5" />
            </div>

            <span className="text-[9.5px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
              Protected Connection Established
            </span>

            <h3 className="text-xl font-bold text-white mt-4">Authorized Workspace Session</h3>
            <p className="text-xs text-neutral-400 leading-relaxed mt-2 max-w-sm mx-auto">
              You are logged in as <span className="font-bold text-white font-serif">{emailInput}</span>. Standard session timeout executes on idle state.
            </p>

            <div className="my-6 p-4 bg-[#0A0A0A]/40 border border-[#242424] rounded-2.5xl space-y-1.5 font-mono text-[10.5px] leading-relaxed text-left text-neutral-400">
              <p className="flex justify-between">
                <span>Account Tier:</span>
                <span className="text-white font-extrabold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-pulse" />
                  Enterprise Full Access
                </span>
              </p>
              <p className="flex justify-between">
                <span>Access Node:</span>
                <span className="text-[#3772FF] font-bold">Node-792d-CFO</span>
              </p>
            </div>

            <button
              onClick={handleSignOut}
              className="w-full flex items-center justify-between px-5 py-3.5 bg-neutral-900 border border-white/5 hover:border-white/20 hover:bg-neutral-800 rounded-xl text-xs font-bold text-neutral-300 hover:text-white transition-all cursor-pointer"
            >
              <span>Terminate Session Token</span>
              <LogOut className="w-4 h-4 text-red-500" />
            </button>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
