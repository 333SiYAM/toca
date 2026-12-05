import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { Division, TravelerType } from '../types';
import { authService } from '../services/authService';
import {
  X,
  User,
  Mail,
  Lock,
  Phone,
  ShieldCheck,
  Sparkles,
  Compass,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
  Smartphone,
  RotateCcw,
  KeyRound,
  AlertCircle,
  HelpCircle,
  Shield,
  Check,
} from 'lucide-react';

export const LoginModal: React.FC = () => {
  const { language } = useLanguage();
  const { isLoginModalOpen, setIsLoginModalOpen, loginUser, showToast } = useApp();

  type AuthTab = 'phone' | 'email' | 'signup' | 'forgot';
  const [authTab, setAuthTab] = useState<AuthTab>('phone');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Phone OTP Flow states
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState(45);
  const [dispatchedOtp, setDispatchedOtp] = useState<string | null>(null);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Email Sign-In states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Registration states
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [travelerType, setTravelerType] = useState<TravelerType>('Domestic Explorer');
  const [homeDivision, setHomeDivision] = useState<Division>('Dhaka');
  const [selectedAvatar, setSelectedAvatar] = useState(
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
  );
  const [nidVerified, setNidVerified] = useState(false);

  // Forgot password states
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [forgotStep, setForgotStep] = useState<'input' | 'success'>('input');

  const avatarOptions = [
    {
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      label: 'Backpacker',
    },
    {
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      label: 'Tanvir (Wildlife)',
    },
    {
      url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
      label: 'Anika (Heritage)',
    },
    {
      url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
      label: 'Nusrat (Nature)',
    },
  ];

  // Clear errors when switching tabs
  useEffect(() => {
    setErrorMessage(null);
  }, [authTab]);

  // OTP countdown timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (otpSent && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, resendTimer]);

  if (!isLoginModalOpen) return null;

  // Send SMS OTP
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const cleanDigits = phoneNumber.replace(/\D/g, '');
    if (cleanDigits.length < 8) {
      setErrorMessage('Please enter a valid 10-digit mobile number (e.g. 1712345678)');
      return;
    }

    const { code } = authService.sendSmsOtp(phoneNumber);
    setDispatchedOtp(code);
    setOtpSent(true);
    setResendTimer(45);
    setOtpDigits(['', '', '', '', '', '']);
    showToast(`SMS Verification Code sent to +880 ${cleanDigits} 📲`);

    // Auto-focus first digit input after render
    setTimeout(() => {
      otpInputRefs.current[0]?.focus();
    }, 150);
  };

  // Handle single digit input and focus shifting
  const handleOtpDigitChange = (index: number, value: string) => {
    const char = value.replace(/\D/g, '').slice(-1);
    const newDigits = [...otpDigits];
    newDigits[index] = char;
    setOtpDigits(newDigits);
    setErrorMessage(null);

    // Auto-advance
    if (char && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace navigation in OTP
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  // Handle pasting full 6 digits
  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const newDigits = [...otpDigits];
    for (let i = 0; i < 6; i++) {
      newDigits[i] = pasted[i] || '';
    }
    setOtpDigits(newDigits);
    const nextEmpty = newDigits.findIndex((d) => !d);
    if (nextEmpty !== -1) {
      otpInputRefs.current[nextEmpty]?.focus();
    } else {
      otpInputRefs.current[5]?.focus();
    }
  };

  // Verify OTP
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const fullCode = otpDigits.join('');
    if (fullCode.length !== 6) {
      setErrorMessage('Please enter all 6 digits of the verification code');
      return;
    }

    const result = authService.verifySmsOtp(phoneNumber, fullCode);
    if (!result.success || !result.user) {
      setErrorMessage(result.error || 'Verification failed. Please try again.');
      return;
    }

    loginUser(result.user);
  };

  // Email & Password Sign In
  const handleEmailSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const result = authService.signInWithEmail(email, password);

    if (!result.success || !result.user) {
      setErrorMessage(result.error || 'Sign in failed');
      return;
    }

    loginUser(result.user);
  };

  // Sign Up / Register
  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!regName.trim()) {
      setErrorMessage('Please enter your full name');
      return;
    }
    if (!regEmail.trim() || !regEmail.includes('@')) {
      setErrorMessage('Please enter a valid email address');
      return;
    }
    if (regPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters long');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMessage('Passwords do not match. Please verify both password fields.');
      return;
    }

    const result = authService.signUp({
      name: regName,
      email: regEmail,
      phone: regPhone,
      password: regPassword,
      travelerType,
      homeDivision,
      avatar: selectedAvatar,
    });

    if (!result.success || !result.user) {
      setErrorMessage(result.error || 'Failed to create account');
      return;
    }

    loginUser(result.user);
  };

  // Google One-Tap Sign In
  const handleGoogleSignIn = () => {
    const accounts = authService.getAllAccounts();
    const googleAccount = accounts.find((a) => a.email.endsWith('@gmail.com'));
    if (googleAccount) {
      const result = authService.signInWithEmail(googleAccount.email, googleAccount.password);
      if (result.success && result.user) {
        loginUser(result.user);
        showToast(`Signed in with Google as ${result.user.name} ✓`);
        return;
      }
    }
    // Direct user to define their own Google name and email
    setAuthTab('signup');
    setErrorMessage(null);
    showToast('Enter your Google name and Gmail to create your traveler profile');
  };

  // Quick Account Login
  const handleQuickLogin = (userEmail: string) => {
    const result = authService.signInWithEmail(userEmail, 'password123');
    if (result.success && result.user) {
      loginUser(result.user);
    }
  };

  // Reset Password Handler
  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const result = authService.resetPassword(forgotIdentifier, forgotNewPassword);
    if (!result.success) {
      setErrorMessage(result.error || 'Reset failed');
      return;
    }
    setForgotStep('success');
    showToast('Password reset successfully! Please sign in with your new password.');
  };

  const handleFillDemoOtp = () => {
    const demo = ['8', '4', '9', '2', '0', '1'];
    setOtpDigits(demo);
    setErrorMessage(null);
    showToast('Demo OTP 849201 filled ✓');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#FAF8F3] border border-[#E8E3D7] rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top Organic Header */}
        <div className="p-5 sm:p-6 bg-[#2A523D] text-[#F8F6F0] relative">
          <button
            onClick={() => setIsLoginModalOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F8F6F0] transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-1">
            <Compass className="w-4 h-4 text-emerald-300" />
            <span>TOCA Traveler Passport & Account</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-[#F8F6F0]">
            {authTab === 'signup'
              ? 'Create Traveler Profile'
              : authTab === 'forgot'
              ? 'Reset Your Password'
              : 'Sign In to TOCA'}
          </h2>
          <p className="text-xs text-emerald-100/90 mt-0.5">
            Sync your itineraries, offline guides, and 8-division travel badges across all devices.
          </p>

          {/* Tab Selector */}
          {authTab !== 'forgot' && (
            <div className="mt-4 flex items-center p-1 bg-black/20 backdrop-blur-md rounded-full text-xs font-semibold">
              <button
                onClick={() => {
                  setAuthTab('phone');
                  setOtpSent(false);
                }}
                className={`flex-1 py-1.5 rounded-full transition-all flex items-center justify-center gap-1.5 ${
                  authTab === 'phone'
                    ? 'bg-[#F8F6F0] text-[#2A523D] shadow-sm font-bold'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile OTP</span>
              </button>
              <button
                onClick={() => setAuthTab('email')}
                className={`flex-1 py-1.5 rounded-full transition-all flex items-center justify-center gap-1.5 ${
                  authTab === 'email'
                    ? 'bg-[#F8F6F0] text-[#2A523D] shadow-sm font-bold'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email & Pass</span>
              </button>
              <button
                onClick={() => setAuthTab('signup')}
                className={`flex-1 py-1.5 rounded-full transition-all flex items-center justify-center gap-1.5 ${
                  authTab === 'signup'
                    ? 'bg-[#F8F6F0] text-[#2A523D] shadow-sm font-bold'
                    : 'text-emerald-100 hover:text-white'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Register</span>
              </button>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-4 overflow-y-auto">
          {/* Error Banner */}
          {errorMessage && (
            <div className="p-3 bg-[#F7EBE7] border border-[#EDD4CC] rounded-3xl text-xs text-rose-800 flex items-start gap-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-[#C86B4F] shrink-0 mt-0.5" />
              <div className="flex-1 font-medium">{errorMessage}</div>
            </div>
          )}

          {/* 1-Tap Google Sign-In Button */}
          {authTab !== 'signup' && authTab !== 'forgot' && (
            <button
              onClick={handleGoogleSignIn}
              type="button"
              className="w-full py-2.5 px-4 rounded-3xl border border-[#E8E3D7] hover:bg-white text-[#26382E] font-semibold text-xs flex items-center justify-center gap-2 shadow-sm shadow-[#2A523D]/4 transition-all"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          )}



          {/* MODE 1: Mobile SMS OTP */}
          {authTab === 'phone' && (
            <div className="space-y-4">
              {!otpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#26382E] mb-1.5">
                      Bangladesh Mobile Number
                    </label>
                    <div className="relative flex items-center">
                      <div className="absolute left-3 flex items-center gap-1.5 text-[#566D60] font-bold text-xs pointer-events-none border-r border-[#E8E3D7] pr-2">
                        <span className="text-sm">🇧🇩</span>
                        <span>+880</span>
                      </div>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                        placeholder="1712-345678"
                        maxLength={10}
                        required
                        className="w-full pl-22 pr-4 py-2.5 rounded-3xl border border-[#E8E3D7] text-sm font-mono font-medium focus:outline-none focus:ring-2 focus:ring-emerald-700"
                      />
                    </div>
                    <p className="text-[11px] text-[#6B7B71] mt-1">
                      Works with all operators: Grameenphone, Banglalink, Robi, Teletalk, Airtel.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <span>Send SMS Verification Code</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                /* OTP Verification Screen */
                <form onSubmit={handleVerifyOtp} className="space-y-4 animate-fadeIn">
                  {/* Simulated Incoming SMS Banner */}
                  <div className="p-3.5 bg-emerald-900 text-white rounded-3xl shadow-md border border-emerald-700 space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-emerald-200 font-mono">
                      <span>📲 SMS: +880-TOCA-BD</span>
                      <span>Just now</span>
                    </div>
                    <p className="text-xs text-white leading-relaxed">
                      Your TOCA verification code is: <strong className="text-amber-300 text-sm tracking-wider">{dispatchedOtp || '849201'}</strong>. Valid for 5 minutes.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#26382E] mb-2 text-center">
                      Enter 6-Digit Code sent to +880 {phoneNumber}
                    </label>

                    {/* 6 Digit Auto-Advancing Input Boxes */}
                    <div
                      className="flex items-center justify-center gap-2 sm:gap-2.5"
                      onPaste={handleOtpPaste}
                    >
                      {otpDigits.map((digit, i) => (
                        <input
                          key={i}
                          ref={(el) => {
                            otpInputRefs.current[i] = el;
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpDigitChange(i, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(i, e)}
                          className="w-11 h-12 sm:w-12 sm:h-13 text-center text-lg font-bold font-mono rounded-3xl border-2 border-[#2A523D] bg-white text-[#1D2A22] focus:outline-none focus:ring-2 focus:ring-[#2A523D] transition-all"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <button
                      type="button"
                      onClick={handleFillDemoOtp}
                      className="text-[#2A523D] font-bold hover:underline flex items-center gap-1"
                    >
                      <span>⚡ Auto-fill 849201</span>
                    </button>

                    <span className="text-[#6B7B71] font-mono">
                      {resendTimer > 0 ? (
                        `Resend in ${resendTimer}s`
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            const { code } = authService.sendSmsOtp(phoneNumber);
                            setDispatchedOtp(code);
                            setResendTimer(45);
                            showToast(`New SMS code sent!`);
                          }}
                          className="text-[#2A523D] font-bold hover:underline"
                        >
                          Resend Code
                        </button>
                      )}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verify & Sign In</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setErrorMessage(null);
                    }}
                    className="w-full text-center text-xs text-[#6B7B71] hover:text-[#3E5246] font-medium"
                  >
                    ← Change phone number
                  </button>
                </form>
              )}
            </div>
          )}

          {/* MODE 2: Email & Password */}
          {authTab === 'email' && (
            <form onSubmit={handleEmailSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#26382E] mb-1">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Mail className="absolute left-3.5 w-4 h-4 text-[#8E9C93] pointer-events-none" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="traveler@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-3xl border border-[#E8E3D7] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-[#26382E]">Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotIdentifier(email);
                      setAuthTab('forgot');
                    }}
                    className="text-xs text-[#2A523D] font-semibold hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 w-4 h-4 text-[#8E9C93] pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Your password"
                    className="w-full pl-10 pr-10 py-2.5 rounded-3xl border border-[#E8E3D7] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 text-[#8E9C93] hover:text-[#566D60]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <p className="text-[11px] text-[#8E9C93] mt-1">
                  Default demo password: <code className="text-[#2A523D] font-bold">password123</code>
                </p>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-[#3E5246]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-3.5 h-3.5 text-[#2A523D] rounded"
                  />
                  <span>Remember my login on this device</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <span>Sign In with Email</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center pt-1 text-xs text-[#6B7B71]">
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setAuthTab('signup')}
                  className="text-[#2A523D] font-bold hover:underline"
                >
                  Create one now
                </button>
              </div>
            </form>
          )}

          {/* MODE 3: New Account Registration */}
          {authTab === 'signup' && (
            <form onSubmit={handleSignUp} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#26382E] mb-1">Full Name *</label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  required
                  placeholder="e.g. Your Name"
                  className="w-full px-3.5 py-2 rounded-3xl border border-[#E8E3D7] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#26382E] mb-1">Email *</label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    required
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2 rounded-3xl border border-[#E8E3D7] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#26382E] mb-1">Mobile (+880)</label>
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="1712-345678"
                    className="w-full px-3.5 py-2 rounded-3xl border border-[#E8E3D7] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#26382E] mb-1">
                    Password (min 6 chars) *
                  </label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2 rounded-3xl border border-[#E8E3D7] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#26382E] mb-1">
                    Confirm Password *
                  </label>
                  <input
                    type="password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2 rounded-3xl border border-[#E8E3D7] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#26382E] mb-1">Home Division</label>
                  <select
                    value={homeDivision}
                    onChange={(e) => setHomeDivision(e.target.value as Division)}
                    className="w-full px-3 py-2 rounded-3xl border border-[#E8E3D7] text-xs bg-white text-[#1D2A22] focus:outline-none focus:ring-2 focus:ring-[#2A523D]"
                  >
                    {['Dhaka', 'Chattogram', 'Sylhet', 'Khulna', 'Rajshahi', 'Barishal', 'Rangpur', 'Mymensingh'].map(
                      (div) => (
                        <option key={div} value={div}>
                          {div} Division
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#26382E] mb-1">Traveler Type</label>
                  <select
                    value={travelerType}
                    onChange={(e) => setTravelerType(e.target.value as TravelerType)}
                    className="w-full px-3 py-2 rounded-3xl border border-[#E8E3D7] text-xs bg-white text-[#1D2A22] focus:outline-none focus:ring-2 focus:ring-[#2A523D]"
                  >
                    <option value="Domestic Explorer">Domestic Explorer</option>
                    <option value="Student Backpacker">Student Backpacker</option>
                    <option value="Family Planner">Family Planner</option>
                    <option value="International Tourist">International Tourist</option>
                    <option value="Solo Adventurer">Solo Adventurer</option>
                  </select>
                </div>
              </div>

              {/* Avatar Selector */}
              <div>
                <label className="block text-xs font-bold text-[#26382E] mb-1">Select Avatar</label>
                <div className="grid grid-cols-4 gap-2">
                  {avatarOptions.map((opt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedAvatar(opt.url)}
                      className={`p-1 rounded-3xl border-2 transition-all flex flex-col items-center gap-1 ${
                        selectedAvatar === opt.url
                          ? 'border-emerald-700 ring-2 ring-emerald-400 bg-[#E5EDE7]'
                          : 'border-transparent hover:border-[#E8E3D7]'
                      }`}
                    >
                      <img
                        src={opt.url}
                        alt={opt.label}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <span className="text-[9px] text-[#566D60] font-medium truncate w-full text-center">
                        {opt.label.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Create Account & Start Traveling</span>
              </button>

              <div className="text-center text-xs text-[#6B7B71]">
                Already registered?{' '}
                <button
                  type="button"
                  onClick={() => setAuthTab('email')}
                  className="text-[#2A523D] font-bold hover:underline"
                >
                  Sign In instead
                </button>
              </div>
            </form>
          )}

          {/* MODE 4: Forgot Password */}
          {authTab === 'forgot' && (
            <div className="space-y-4">
              {forgotStep === 'input' ? (
                <form onSubmit={handleResetPassword} className="space-y-4">
                  <div className="p-3 bg-amber-50 rounded-3xl border border-amber-500/20 text-xs text-amber-900">
                    <p className="font-bold">Password Recovery</p>
                    <p className="text-[11px] text-amber-800 mt-0.5">
                      Enter the email or phone number associated with your TOCA account to set a new password.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#26382E] mb-1">
                      Email or Mobile (+880)
                    </label>
                    <input
                      type="text"
                      value={forgotIdentifier}
                      onChange={(e) => setForgotIdentifier(e.target.value)}
                      required
                      placeholder="e.g. traveler@example.com"
                      className="w-full px-3.5 py-2.5 rounded-3xl border border-[#E8E3D7] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#26382E] mb-1">
                      New Password (min 6 chars)
                    </label>
                    <input
                      type="password"
                      value={forgotNewPassword}
                      onChange={(e) => setForgotNewPassword(e.target.value)}
                      required
                      placeholder="Enter new password"
                      className="w-full px-3.5 py-2.5 rounded-3xl border border-[#E8E3D7] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-700"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                  >
                    Update Password & Save
                  </button>

                  <button
                    type="button"
                    onClick={() => setAuthTab('email')}
                    className="w-full text-center text-xs text-[#6B7B71] hover:text-[#3E5246]"
                  >
                    ← Back to Sign In
                  </button>
                </form>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="w-12 h-12 bg-[#E5EDE7] text-[#2A523D] rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-[#1D2A22]">Password Updated!</h3>
                    <p className="text-xs text-[#6B7B71] mt-1">
                      You can now log in with your updated credentials.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setAuthTab('email');
                      setForgotStep('input');
                    }}
                    className="px-6 py-2.5 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-white font-bold text-xs"
                  >
                    Sign In Now
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
