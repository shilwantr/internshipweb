import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  Gift,
  Link2,
  Loader2,
  LogOut,
  Phone,
  Share2,
  User as UserIcon,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  buildReferralLink,
  completeGoogleProfile,
  fetchReferralUses,
  formatAuthError,
  loginWithMobile,
  registerWithMobile,
  sanitizeReferralCode,
  signInWithGoogleAccount,
} from '../../services/authService';
import { submitPaymentConfirmation } from '../../services/paymentService';
import { ComicButton } from '../ui/ComicButton';
import { CashfreeSeatButton } from '../ui/CashfreeSeatButton';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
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
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export function AuthModal() {
  const {
    profile,
    pendingGoogleUser,
    pendingRefCode,
    authModalOpen,
    authModalView,
    closeAuthModal,
    setAuthModalView,
    setPendingGoogleUser,
    setProfileDirect,
    signOut,
  } = useAuth();

  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [refCode, setRefCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [cashfreeRefId, setCashfreeRefId] = useState('');
  const [confirmingPayment, setConfirmingPayment] = useState(false);
  const [referralUses, setReferralUses] = useState<
    Array<{ userId: string; userName: string; usedAt: string }>
  >([]);

  // Pre-fill referral code from URL param whenever the modal opens
  useEffect(() => {
    if (authModalOpen && pendingRefCode && !refCode) {
      setRefCode(pendingRefCode);
    }
  }, [authModalOpen, pendingRefCode, refCode]);

  // Clear stale errors when switching views
  useEffect(() => {
    setError(null);
    setNotice(null);
  }, [authModalView, authModalOpen]);

  // Pre-fill name when finishing Google Sign-In
  useEffect(() => {
    if (authModalView === 'google-mobile' && pendingGoogleUser?.displayName) {
      setName(pendingGoogleUser.displayName);
    }
  }, [authModalView, pendingGoogleUser]);

  // Load recent referral uses when viewing profile
  useEffect(() => {
    if (authModalOpen && authModalView === 'profile' && profile?.referralCode) {
      fetchReferralUses(profile.referralCode).then(setReferralUses);
    }
  }, [authModalOpen, authModalView, profile?.referralCode, profile?.referralCount]);

  if (!authModalOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const userProfile = await loginWithMobile(mobile, password);
      if (userProfile) {
        setProfileDirect(userProfile);
      }
      setAuthModalView('profile');
      setPassword('');
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const { profile: created, warning } = await registerWithMobile({
        name,
        mobile,
        password,
        referralCode: refCode,
      });
      setProfileDirect(created);
      if (warning) {
        setNotice(warning);
      }
      setAuthModalView('profile');
      setPassword('');
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const result = await signInWithGoogleAccount();
      if (result.needsMobile) {
        setPendingGoogleUser(result.user);
        setName(result.user.displayName || '');
        setAuthModalView('google-mobile');
      } else if (result.profile) {
        setProfileDirect(result.profile);
        setAuthModalView('profile');
      }
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleCompleteGoogle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingGoogleUser) return;
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const { profile: created, warning } = await completeGoogleProfile({
        user: pendingGoogleUser,
        name,
        mobile,
        referralCode: refCode,
      });
      setProfileDirect(created);
      setPendingGoogleUser(null);
      if (warning) setNotice(warning);
      setAuthModalView('profile');
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const copyText = async (value: string, type: 'code' | 'link') => {
    try {
      await navigator.clipboard.writeText(value);
      if (type === 'code') {
        setCopiedCode(true);
        window.setTimeout(() => setCopiedCode(false), 1800);
      } else {
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 1800);
      }
    } catch {
      // Fallback ignored
    }
  };

  const shareReferralLink = async () => {
    if (!profile) return;
    const link = buildReferralLink(profile.referralCode);
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join The UG Backpage',
          text: `Use my referral code ${profile.referralCode} to join The UG Backpage!`,
          url: link,
        });
        return;
      } catch {
        // User cancelled share dialog
      }
    }
    await copyText(link, 'link');
  };

  const handleConfirmPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setError(null);
    setNotice(null);
    setConfirmingPayment(true);
    try {
      await submitPaymentConfirmation({
        profile,
        cashfreeRefId,
        markCompleted: false,
      });
      setProfileDirect({
        ...profile,
        seatStatus: 'pending_verification',
      });
      setCashfreeRefId('');
      setNotice('Payment reference submitted! We will verify it and reward your referrer.');
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setConfirmingPayment(false);
    }
  };

  const shareLink = profile ? buildReferralLink(profile.referralCode) : '';

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/55 backdrop-blur-[2px]"
        role="dialog"
        aria-modal="true"
        aria-label="Account and Referral Modal"
        onClick={closeAuthModal}
      >
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md bg-paper border-2 border-ink shadow-[5px_5px_0px_#191716] max-h-[90vh] overflow-y-auto"
        >
          {/* Header strip */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b-2 border-ink bg-[#FEFCF8]">
            <div>
              <p className="font-editorial italic text-xs text-comic-red leading-none">
                The UG Backpage · Member Desk
              </p>
              <h2 className="font-editorial font-bold text-xl text-ink mt-1 leading-none">
                {authModalView === 'login' && 'Sign In'}
                {authModalView === 'register' && 'Create Your Account'}
                {authModalView === 'google-mobile' && 'Add Mobile Number'}
                {authModalView === 'profile' && 'Your Member Profile'}
              </h2>
            </div>
            <button
              type="button"
              onClick={closeAuthModal}
              aria-label="Close modal"
              className="w-8 h-8 inline-flex items-center justify-center border border-ink/40 bg-paper text-ink hover:border-ink hover:bg-paper-alt cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            {/* Tabs for Login / Register */}
            {(authModalView === 'login' || authModalView === 'register') && (
              <div className="grid grid-cols-2 border border-ink/40 bg-paper-alt p-1 gap-1">
                <button
                  type="button"
                  onClick={() => setAuthModalView('login')}
                  className={`py-1.5 text-sm font-sans font-semibold cursor-pointer transition-colors ${
                    authModalView === 'login'
                      ? 'bg-ink text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setAuthModalView('register')}
                  className={`py-1.5 text-sm font-sans font-semibold cursor-pointer transition-colors ${
                    authModalView === 'register'
                      ? 'bg-ink text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Register
                </button>
              </div>
            )}

            {/* Pre-filled referral banner */}
            {pendingRefCode &&
              (authModalView === 'register' || authModalView === 'google-mobile') && (
                <div className="flex items-center gap-2 px-3 py-2 bg-comic-blue-soft border border-comic-blue/40 text-xs font-sans text-comic-blue">
                  <Gift className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    Referral code <strong className="tracking-wider">{pendingRefCode}</strong> applied from invite link.
                  </span>
                </div>
              )}

            {error && (
              <div className="px-3 py-2 bg-comic-red-soft border border-comic-red/50 text-xs font-sans text-comic-red">
                {error}
              </div>
            )}

            {notice && (
              <div className="px-3 py-2 bg-comic-blue-soft border border-comic-blue/40 text-xs font-sans text-comic-blue">
                {notice}
              </div>
            )}

            {/* LOGIN VIEW */}
            {authModalView === 'login' && (
              <form onSubmit={handleLogin} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-sans font-semibold text-ink mb-1">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full pl-9 pr-3 py-2 border border-ink/50 bg-[#FEFCF8] text-sm font-sans text-ink focus:outline-none focus:border-comic-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans font-semibold text-ink mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-3 py-2 border border-ink/50 bg-[#FEFCF8] text-sm font-sans text-ink focus:outline-none focus:border-comic-blue"
                  />
                </div>

                <ComicButton
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                  disabled={busy}
                >
                  {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Login with Mobile'}
                </ComicButton>

                <div className="relative flex items-center py-1">
                  <div className="flex-1 border-t border-ink/20" />
                  <span className="px-3 text-[11px] font-editorial italic text-ink-muted">or</span>
                  <div className="flex-1 border-t border-ink/20" />
                </div>

                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={busy}
                  className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 border-2 border-ink bg-[#FEFCF8] text-sm font-sans font-semibold text-ink shadow-[2px_2px_0px_#191716] hover:bg-paper-alt cursor-pointer disabled:opacity-60 transition-colors"
                >
                  <GoogleIcon />
                  <span>Continue with Google</span>
                </button>
              </form>
            )}

            {/* REGISTER VIEW */}
            {authModalView === 'register' && (
              <form onSubmit={handleRegister} className="space-y-3">
                <div>
                  <label className="block text-xs font-sans font-semibold text-ink mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full pl-9 pr-3 py-2 border border-ink/50 bg-[#FEFCF8] text-sm font-sans text-ink focus:outline-none focus:border-comic-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans font-semibold text-ink mb-1">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full pl-9 pr-3 py-2 border border-ink/50 bg-[#FEFCF8] text-sm font-sans text-ink focus:outline-none focus:border-comic-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans font-semibold text-ink mb-1">
                    Create Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full px-3 py-2 border border-ink/50 bg-[#FEFCF8] text-sm font-sans text-ink focus:outline-none focus:border-comic-blue"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-semibold text-ink mb-1">
                    Referral Code <span className="font-normal text-ink-muted">(optional · 6 chars)</span>
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={refCode}
                    onChange={(e) => setRefCode(sanitizeReferralCode(e.target.value))}
                    placeholder="E.G. UG7K2P"
                    className="w-full px-3 py-2 border border-ink/50 bg-[#FEFCF8] text-sm font-mono uppercase tracking-[0.2em] text-ink focus:outline-none focus:border-comic-red"
                  />
                </div>

                <ComicButton
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                  disabled={busy}
                >
                  {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Account'}
                </ComicButton>

                <div className="relative flex items-center py-0.5">
                  <div className="flex-1 border-t border-ink/20" />
                  <span className="px-3 text-[11px] font-editorial italic text-ink-muted">or</span>
                  <div className="flex-1 border-t border-ink/20" />
                </div>

                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={busy}
                  className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 border-2 border-ink bg-[#FEFCF8] text-sm font-sans font-semibold text-ink shadow-[2px_2px_0px_#191716] hover:bg-paper-alt cursor-pointer disabled:opacity-60 transition-colors"
                >
                  <GoogleIcon />
                  <span>Sign up with Google</span>
                </button>
              </form>
            )}

            {/* GOOGLE MOBILE COMPLETION VIEW */}
            {authModalView === 'google-mobile' && pendingGoogleUser && (
              <form onSubmit={handleCompleteGoogle} className="space-y-3.5">
                <div className="flex items-center gap-3 p-3 bg-[#FEFCF8] border border-ink/25">
                  {pendingGoogleUser.photoURL ? (
                    <img
                      src={pendingGoogleUser.photoURL}
                      alt=""
                      className="w-10 h-10 rounded-full border border-ink/40"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-paper-alt border border-ink/40 flex items-center justify-center font-editorial font-bold text-ink">
                      {(pendingGoogleUser.displayName || 'U').slice(0, 1)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink truncate">
                      {pendingGoogleUser.displayName || 'Google User'}
                    </p>
                    <p className="text-xs text-ink-muted truncate">{pendingGoogleUser.email}</p>
                  </div>
                </div>

                <p className="text-xs font-editorial italic text-ink-muted">
                  Just add your mobile number to finish creating your User ID and generate your referral code.
                </p>

                <div>
                  <label className="block text-xs font-sans font-semibold text-ink mb-1">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full pl-9 pr-3 py-2 border border-ink/50 bg-[#FEFCF8] text-sm font-sans text-ink focus:outline-none focus:border-comic-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans font-semibold text-ink mb-1">
                    Referral Code <span className="font-normal text-ink-muted">(optional · 6 chars)</span>
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={refCode}
                    onChange={(e) => setRefCode(sanitizeReferralCode(e.target.value))}
                    placeholder="E.G. UG7K2P"
                    className="w-full px-3 py-2 border border-ink/50 bg-[#FEFCF8] text-sm font-mono uppercase tracking-[0.2em] text-ink focus:outline-none focus:border-comic-red"
                  />
                </div>

                <ComicButton
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full justify-center"
                  disabled={busy}
                >
                  {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Finish & Get My Referral Code'}
                </ComicButton>
              </form>
            )}

            {/* PROFILE & REFERRAL VIEW */}
            {authModalView === 'profile' && profile && (
              <div className="space-y-4">
                {/* Identity Card */}
                <div className="p-4 bg-[#FEFCF8] border border-ink/40 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-editorial font-bold text-lg text-ink leading-tight">
                        {profile.name}
                      </p>
                      <p className="text-xs font-mono text-ink-muted mt-0.5">
                        ID: <span className="text-ink font-semibold">{profile.userId}</span>
                      </p>
                    </div>
                    <span className="text-[11px] font-sans uppercase tracking-wider px-2 py-0.5 border border-ink/30 bg-paper text-ink">
                      {profile.authProvider === 'google' ? 'Google' : 'Mobile'}
                    </span>
                  </div>
                  <div className="pt-1 border-t border-ink/10 text-xs font-sans text-ink-muted space-y-0.5">
                    <p>Mobile: <span className="text-ink font-medium">{profile.mobile}</span></p>
                    {profile.email && (
                      <p>Email: <span className="text-ink font-medium">{profile.email}</span></p>
                    )}
                    {profile.referredByCode && (
                      <p>
                        Referred by:{' '}
                        <span className="font-mono font-semibold text-comic-blue">
                          {profile.referredByCode}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Seat Reservation / Cashfree Payment Card */}
                <div className="p-4 bg-[#FEFCF8] border border-ink/50 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-editorial italic text-sm text-ink">
                      Seat Reservation
                    </span>
                    <span
                      className={`text-[10px] font-sans font-semibold uppercase tracking-wider px-2 py-0.5 border ${
                        profile.seatStatus === 'completed'
                          ? 'bg-[#eef9ec] border-[#28aa0d] text-[#1c7a09]'
                          : profile.seatStatus === 'pending_verification'
                          ? 'bg-comic-blue-soft border-comic-blue/40 text-comic-blue'
                          : 'bg-paper border-ink/30 text-ink-muted'
                      }`}
                    >
                      {profile.seatStatus === 'completed'
                        ? 'Confirmed'
                        : profile.seatStatus === 'pending_verification'
                        ? 'Verifying'
                        : profile.seatStatus === 'initiated'
                        ? 'Payment Started'
                        : 'Unpaid'}
                    </span>
                  </div>

                  <div className="flex justify-center">
                    <CashfreeSeatButton />
                  </div>

                  {profile.seatStatus === 'completed' ? (
                    <p className="flex items-center gap-1.5 text-xs font-sans text-[#1c7a09]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      Your seat is confirmed
                      {profile.referredByCode
                        ? ` · Referral ${profile.referredByCode} credited.`
                        : '.'}
                    </p>
                  ) : (
                    <form onSubmit={handleConfirmPayment} className="pt-2 border-t border-ink/15 space-y-2">
                      <p className="text-[11px] font-sans text-ink-muted">
                        Already paid on Cashfree? Enter your Payment / Order ID below to link it to your account
                        {profile.referredByCode ? ` and credit referrer ${profile.referredByCode}` : ''}:
                      </p>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          required
                          value={cashfreeRefId}
                          onChange={(e) => setCashfreeRefId(e.target.value)}
                          placeholder="Cashfree Order / Ref ID"
                          className="flex-1 px-2.5 py-1.5 text-xs font-mono bg-paper border border-ink/40 text-ink focus:outline-none focus:border-comic-blue"
                        />
                        <button
                          type="submit"
                          disabled={confirmingPayment}
                          className="px-3 py-1.5 border border-ink bg-ink text-white text-xs font-sans font-semibold hover:bg-comic-blue cursor-pointer shrink-0 disabled:opacity-60"
                        >
                          {confirmingPayment ? '...' : 'Submit'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                {/* Referral Code & Stats */}
                <div className="p-4 bg-paper-alt border-2 border-ink space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-editorial italic text-sm text-ink">
                      Your Referral Code
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-comic-red bg-comic-red-soft border border-comic-red/30 px-2 py-0.5">
                        <Users className="w-3.5 h-3.5" />
                        {profile.referralCount ?? 0} joined
                      </span>
                      {(profile.paidReferralCount ?? 0) > 0 && (
                        <span className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-[#1c7a09] bg-[#eef9ec] border border-[#28aa0d]/40 px-2 py-0.5">
                          {profile.paidReferralCount} paid
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 bg-[#FEFCF8] border border-ink/60 px-3 py-2.5">
                    <span className="font-mono text-xl font-bold tracking-[0.25em] text-ink select-all">
                      {profile.referralCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(profile.referralCode, 'code')}
                      className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-ink hover:text-comic-blue cursor-pointer"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-700" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  {/* Shareable Link */}
                  <div className="space-y-1.5">
                    <label className="flex items-center gap-1 text-[11px] font-sans font-semibold uppercase tracking-wider text-ink-muted">
                      <Link2 className="w-3 h-3" />
                      Shareable Invite Link
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={shareLink}
                        onFocus={(e) => e.currentTarget.select()}
                        className="flex-1 px-2.5 py-1.5 text-xs font-mono bg-[#FEFCF8] border border-ink/40 text-ink truncate"
                      />
                      <button
                        type="button"
                        onClick={() => copyText(shareLink, 'link')}
                        className="px-2.5 py-1.5 border border-ink bg-[#FEFCF8] text-xs font-sans font-semibold text-ink hover:bg-paper cursor-pointer shrink-0"
                      >
                        {copiedLink ? 'Copied!' : 'Copy'}
                      </button>
                      <button
                        type="button"
                        onClick={shareReferralLink}
                        aria-label="Share referral link"
                        className="p-1.5 border border-ink bg-ink text-white hover:bg-comic-red cursor-pointer shrink-0 transition-colors"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* List of users who joined with this code */}
                  {referralUses.length > 0 && (
                    <div className="pt-2 border-t border-ink/15 space-y-1">
                      <p className="text-[11px] font-sans font-semibold uppercase tracking-wider text-ink-muted">
                        Recent Referrals
                      </p>
                      <ul className="space-y-1 max-h-24 overflow-y-auto">
                        {referralUses.slice(0, 6).map((u) => (
                          <li
                            key={u.userId}
                            className="flex items-center justify-between text-xs font-sans text-ink"
                          >
                            <span className="truncate">{u.userName}</span>
                            <span className="text-[11px] text-ink-muted shrink-0 ml-2">
                              {new Date(u.usedAt).toLocaleDateString()}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={signOut}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 border border-ink/40 bg-[#FEFCF8] text-xs font-sans font-semibold text-ink-muted hover:text-comic-red hover:border-comic-red cursor-pointer transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
