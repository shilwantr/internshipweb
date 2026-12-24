import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../lib/firebase';
import type { UserProfile } from '../types';
import {
  fetchUserProfile,
  getPendingReferralFromUrl,
  logoutUser,
  subscribeToUserProfile,
} from '../services/authService';
import {
  getPaymentReturnStatus,
  submitPaymentConfirmation,
} from '../services/paymentService';

export type AuthModalView = 'login' | 'register' | 'google-mobile' | 'profile';

interface AuthContextValue {
  firebaseUser: User | null;
  profile: UserProfile | null;
  loading: boolean;
  pendingGoogleUser: User | null;
  pendingRefCode: string | null;
  authModalOpen: boolean;
  authModalView: AuthModalView;
  openAuthModal: (view?: AuthModalView) => void;
  closeAuthModal: () => void;
  setPendingGoogleUser: (user: User | null) => void;
  setProfileDirect: (profile: UserProfile | null) => void;
  setAuthModalView: (view: AuthModalView) => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [pendingGoogleUser, setPendingGoogleUser] = useState<User | null>(null);
  const [pendingRefCode, setPendingRefCode] = useState<string | null>(() =>
    getPendingReferralFromUrl()
  );
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState<AuthModalView>('login');

  // If user arrives via a ?ref=XXXXXX link and isn't logged in, remember it and pre-fill register view
  useEffect(() => {
    const code = getPendingReferralFromUrl();
    if (code) {
      setPendingRefCode(code);
    }
  }, []);

  // Listen to Firebase Auth state and live Firestore profile updates (so referral count stays real-time)
  useEffect(() => {
    let unsubscribeProfile: (() => void) | null = null;

    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      if (unsubscribeProfile) {
        unsubscribeProfile();
        unsubscribeProfile = null;
      }

      setFirebaseUser(user);

      if (!user) {
        setProfile(null);
        setPendingGoogleUser(null);
        setLoading(false);
        return;
      }

      try {
        const existing = await fetchUserProfile(user.uid);
        if (existing && existing.mobile) {
          setProfile(existing);
          setPendingGoogleUser(null);

          // Automatically mark payment completed if returning from Cashfree with success param
          const returnInfo = getPaymentReturnStatus();
          if (returnInfo.isReturnSuccess && existing.seatStatus !== 'completed') {
            submitPaymentConfirmation({
              profile: existing,
              cashfreeRefId: returnInfo.refId || undefined,
              markCompleted: true,
            }).catch((err) => console.warn('Auto payment confirmation error:', err));
          }
        } else if (user.providerData.some((p) => p.providerId === 'google.com')) {
          // Signed in with Google but hasn't added their mobile number yet
          setProfile(existing);
          setPendingGoogleUser(user);
        }

        unsubscribeProfile = subscribeToUserProfile(user.uid, (liveProfile) => {
          setProfile(liveProfile);
          if (liveProfile && liveProfile.mobile) {
            setPendingGoogleUser(null);
          }
        });
      } catch (err) {
        console.warn('Error loading user profile:', err);
      } finally {
        setLoading(false);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeProfile) unsubscribeProfile();
    };
  }, []);

  const openAuthModal = useCallback(
    (view?: AuthModalView) => {
      if (view) {
        setAuthModalView(view);
      } else if (profile && profile.mobile) {
        setAuthModalView('profile');
      } else if (pendingGoogleUser) {
        setAuthModalView('google-mobile');
      } else if (pendingRefCode) {
        setAuthModalView('register');
      } else {
        setAuthModalView('login');
      }
      setAuthModalOpen(true);
    },
    [profile, pendingGoogleUser, pendingRefCode]
  );

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
  }, []);

  const handleSignOut = useCallback(async () => {
    await logoutUser();
    setProfile(null);
    setPendingGoogleUser(null);
    setAuthModalView('login');
    setAuthModalOpen(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        profile,
        loading,
        pendingGoogleUser,
        pendingRefCode,
        authModalOpen,
        authModalView,
        openAuthModal,
        closeAuthModal,
        setPendingGoogleUser,
        setProfileDirect: setProfile,
        setAuthModalView,
        signOut: handleSignOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
