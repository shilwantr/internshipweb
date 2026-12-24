import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  onSnapshot,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase';
import type { UserProfile } from '../types';

const REF_STORAGE_KEY = 'ug_backpage_pending_ref';
const REF_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/**
 * Strips non-digits from a mobile number and keeps a clean normalized string.
 */
export function normalizeMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length > 10) {
    return digits.slice(-10);
  }
  return digits;
}

/**
 * Maps a mobile number deterministically to a synthetic Firebase Auth email
 * so users can register/login with Mobile Number + Password seamlessly.
 */
export function mobileToAuthEmail(mobile: string): string {
  const normalized = normalizeMobile(mobile);
  return `${normalized}@phone.theugbackpage.app`;
}

/**
 * Generates a readable human-facing User ID linked to the user's mobile number.
 */
export function createUserIdFromMobile(mobile: string, uid: string): string {
  const digits = normalizeMobile(mobile);
  const last4 = digits.slice(-4).padStart(4, '0');
  const suffix = uid.slice(0, 3).toUpperCase();
  return `UG-${last4}-${suffix}`;
}

/**
 * Sanitizes a referral code to 6 uppercase alphanumeric characters.
 */
export function sanitizeReferralCode(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6);
}

/**
 * Checks whether a referral code is strictly 6 uppercase alphanumeric characters.
 */
export function isValidReferralCode(code: string): boolean {
  return /^[A-Z0-9]{6}$/.test(code);
}

/**
 * Generates a random 6-character all-caps alphanumeric referral code.
 */
export function generateReferralCode(): string {
  let code = '';
  const values = new Uint32Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(values);
    for (let i = 0; i < 6; i++) {
      code += REF_CHARS[values[i] % REF_CHARS.length];
    }
  } else {
    for (let i = 0; i < 6; i++) {
      code += REF_CHARS[Math.floor(Math.random() * REF_CHARS.length)];
    }
  }
  return code;
}

/**
 * Builds the shareable referral link that auto-fills the registration box.
 */
export function buildReferralLink(code: string): string {
  if (typeof window === 'undefined') {
    return `https://theugbackpage.app/?ref=${code}`;
  }
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('ref', code);
  return url.toString();
}

/**
 * Reads ?ref=XXXXXX from the URL and caches it in sessionStorage so it stays
 * pre-filled even if the user browses before opening the registration modal.
 */
export function getPendingReferralFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const urlRef = params.get('ref') || params.get('referral') || params.get('code');
    if (urlRef) {
      const cleaned = sanitizeReferralCode(urlRef);
      if (isValidReferralCode(cleaned)) {
        window.sessionStorage.setItem(REF_STORAGE_KEY, cleaned);
        return cleaned;
      }
    }
    const cached = window.sessionStorage.getItem(REF_STORAGE_KEY);
    if (cached && isValidReferralCode(cached)) {
      return cached;
    }
  } catch {
    // Ignore storage access errors
  }
  return null;
}

export function clearPendingReferral(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(REF_STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
}

/**
 * Ensures the generated 6-char referral code is unique in Firestore and reserves it.
 */
async function reserveUniqueReferralCode(ownerUid: string, ownerName: string): Promise<string> {
  for (let attempt = 0; attempt < 8; attempt++) {
    const candidate = generateReferralCode();
    const refDoc = doc(db, 'referralCodes', candidate);
    const snap = await getDoc(refDoc);
    if (!snap.exists()) {
      await setDoc(refDoc, {
        code: candidate,
        ownerUid,
        ownerName,
        usedCount: 0,
        createdAt: new Date().toISOString(),
      });
      return candidate;
    }
  }
  // Extremely unlikely fallback
  const fallback = sanitizeReferralCode(ownerUid.slice(-6).padStart(6, 'X'));
  await setDoc(doc(db, 'referralCodes', fallback), {
    code: fallback,
    ownerUid,
    ownerName,
    usedCount: 0,
    createdAt: new Date().toISOString(),
  });
  return fallback;
}

/**
 * Validates and tracks a referral code when a new user registers.
 */
async function applyReferralCode(
  newUid: string,
  newUserName: string,
  rawCode?: string
): Promise<{ applied: boolean; code: string | null; ownerUid: string | null; warning?: string }> {
  const code = sanitizeReferralCode(rawCode || '');
  if (!code) {
    return { applied: false, code: null, ownerUid: null };
  }
  if (!isValidReferralCode(code)) {
    return {
      applied: false,
      code: null,
      ownerUid: null,
      warning: 'Referral code must be 6 uppercase letters/numbers.',
    };
  }

  try {
    const refDoc = doc(db, 'referralCodes', code);
    const snap = await getDoc(refDoc);
    if (!snap.exists()) {
      return {
        applied: false,
        code: null,
        ownerUid: null,
        warning: `Referral code "${code}" was not found. Account created without referral.`,
      };
    }

    const data = snap.data() as { ownerUid: string };
    if (data.ownerUid === newUid) {
      return {
        applied: false,
        code: null,
        ownerUid: null,
        warning: 'You cannot use your own referral code.',
      };
    }

    // Increment count on referral code lookup doc
    await updateDoc(refDoc, {
      usedCount: increment(1),
    });

    // Record individual referral usage entry
    await setDoc(doc(db, 'referralCodes', code, 'uses', newUid), {
      userId: newUid,
      userName: newUserName,
      usedAt: new Date().toISOString(),
    });

    // Increment count on the referrer's user profile doc
    await updateDoc(doc(db, 'users', data.ownerUid), {
      referralCount: increment(1),
    });

    return { applied: true, code, ownerUid: data.ownerUid };
  } catch (err) {
    console.warn('Could not apply referral code:', err);
    return {
      applied: false,
      code: null,
      ownerUid: null,
      warning: 'Could not verify referral code right now. Your account was still created.',
    };
  }
}

export async function fetchUserProfile(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, 'users', uid));
  if (!snap.exists()) return null;
  return snap.data() as UserProfile;
}

export function subscribeToUserProfile(
  uid: string,
  onChange: (profile: UserProfile | null) => void
): () => void {
  return onSnapshot(
    doc(db, 'users', uid),
    (snap) => {
      onChange(snap.exists() ? (snap.data() as UserProfile) : null);
    },
    (err) => {
      console.warn('Profile listener error:', err);
    }
  );
}

export async function fetchReferralUses(
  code: string
): Promise<Array<{ userId: string; userName: string; usedAt: string }>> {
  try {
    const snap = await getDocs(collection(db, 'referralCodes', code, 'uses'));
    return snap.docs
      .map((d) => d.data() as { userId: string; userName: string; usedAt: string })
      .sort((a, b) => (a.usedAt < b.usedAt ? 1 : -1));
  } catch {
    return [];
  }
}

export interface RegisterMobileInput {
  name: string;
  mobile: string;
  password: string;
  referralCode?: string;
}

export async function registerWithMobile({
  name,
  mobile,
  password,
  referralCode,
}: RegisterMobileInput): Promise<{ profile: UserProfile; warning?: string }> {
  const cleanName = name.trim();
  const cleanMobile = normalizeMobile(mobile);

  if (cleanName.length < 2) {
    throw new Error('Please enter your full name.');
  }
  if (cleanMobile.length < 10) {
    throw new Error('Please enter a valid 10-digit mobile number.');
  }
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }

  const email = mobileToAuthEmail(cleanMobile);
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const user = credential.user;

  await updateProfile(user, { displayName: cleanName });

  const ownReferralCode = await reserveUniqueReferralCode(user.uid, cleanName);
  const refResult = await applyReferralCode(user.uid, cleanName, referralCode);

  const profile: UserProfile = {
    uid: user.uid,
    userId: createUserIdFromMobile(cleanMobile, user.uid),
    name: cleanName,
    mobile: cleanMobile,
    email: null,
    photoURL: null,
    authProvider: 'mobile',
    referralCode: ownReferralCode,
    referredByCode: refResult.code,
    referredByUid: refResult.ownerUid,
    referralCount: 0,
    createdAt: new Date().toISOString(),
  };

  await setDoc(doc(db, 'users', user.uid), profile);
  clearPendingReferral();

  return { profile, warning: refResult.warning };
}

export async function loginWithMobile(
  mobile: string,
  password: string
): Promise<UserProfile | null> {
  const cleanMobile = normalizeMobile(mobile);
  if (cleanMobile.length < 10) {
    throw new Error('Please enter a valid 10-digit mobile number.');
  }
  if (!password) {
    throw new Error('Please enter your password.');
  }

  const email = mobileToAuthEmail(cleanMobile);
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return fetchUserProfile(credential.user.uid);
}

export async function signInWithGoogleAccount(): Promise<{
  user: User;
  profile: UserProfile | null;
  needsMobile: boolean;
}> {
  const result = await signInWithPopup(auth, googleProvider);
  const user = result.user;
  const existing = await fetchUserProfile(user.uid);

  if (existing && existing.mobile) {
    return { user, profile: existing, needsMobile: false };
  }
  return { user, profile: existing, needsMobile: true };
}

export async function completeGoogleProfile(params: {
  user: User;
  name?: string;
  mobile: string;
  referralCode?: string;
}): Promise<{ profile: UserProfile; warning?: string }> {
  const { user, referralCode } = params;
  const cleanName = (params.name || user.displayName || 'Student').trim();
  const cleanMobile = normalizeMobile(params.mobile);

  if (cleanMobile.length < 10) {
    throw new Error('Please enter a valid 10-digit mobile number.');
  }

  const ownReferralCode = await reserveUniqueReferralCode(user.uid, cleanName);
  const refResult = await applyReferralCode(user.uid, cleanName, referralCode);

  const profile: UserProfile = {
    uid: user.uid,
    userId: createUserIdFromMobile(cleanMobile, user.uid),
    name: cleanName,
    mobile: cleanMobile,
    email: user.email || null,
    photoURL: user.photoURL || null,
    authProvider: 'google',
    referralCode: ownReferralCode,
    referredByCode: refResult.code,
    referredByUid: refResult.ownerUid,
    referralCount: 0,
    createdAt: new Date().toISOString(),
  };

  await setDoc(doc(db, 'users', user.uid), profile, { merge: true });
  clearPendingReferral();

  return { profile, warning: refResult.warning };
}

export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

export function formatAuthError(error: unknown): string {
  const code = (error as { code?: string })?.code || '';
  switch (code) {
    case 'auth/email-already-in-use':
      return 'An account with this mobile number already exists. Please log in instead.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect mobile number or password.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completing.';
    case 'auth/popup-blocked':
      return 'Popup was blocked by your browser. Please allow popups for this site.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection.';
    case 'auth/operation-not-allowed':
      return 'Enable Email/Password and Google sign-in in your Firebase Console Authentication settings.';
    default:
      return error instanceof Error ? error.message : 'Something went wrong. Please try again.';
  }
}
