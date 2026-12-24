import {
  addDoc,
  collection,
  doc,
  getDocs,
  increment,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { PaymentRecord, UserProfile } from '../types';

export const CASHFREE_PAYMENT_URL = 'https://payments.cashfree.com/forms/addstill.in';
export const CASHFREE_BRAND_LOGO =
  'https://cashfree-checkoutcartimages-prod.cashfree.com/zypbyte_logoNbh1p14ug6hg_prod.png';
export const CASHFREE_WORDMARK_LOGO =
  'https://cashfreelogo.cashfree.com/assets_images/cfbrand/cf_logo.svg';

/**
 * Records a payment attempt in Firestore right as a signed-in user clicks
 * the Cashfree "Reserve a Seat" button, capturing who referred them so
 * referrals can be rewarded once payment completes.
 */
export async function recordSeatPaymentInitiated(profile: UserProfile): Promise<PaymentRecord> {
  const now = new Date().toISOString();

  const payload = {
    uid: profile.uid,
    userId: profile.userId,
    userName: profile.name,
    mobile: profile.mobile,
    email: profile.email || null,
    referredByCode: profile.referredByCode || null,
    referredByUid: profile.referredByUid || null,
    paymentLink: CASHFREE_PAYMENT_URL,
    cashfreeRefId: null,
    status: 'initiated' as const,
    createdAt: now,
    updatedAt: now,
  };

  const docRef = await addDoc(collection(db, 'payments'), payload);

  await updateDoc(doc(db, 'users', profile.uid), {
    seatStatus: 'initiated',
    lastPaymentId: docRef.id,
  });

  // Also record payment intent under the referrer's code doc if referred
  if (profile.referredByCode) {
    try {
      await updateDoc(doc(db, 'referralCodes', profile.referredByCode, 'uses', profile.uid), {
        paymentId: docRef.id,
        paymentStatus: 'initiated',
        paymentUpdatedAt: now,
      });
    } catch {
      // Non-fatal if the referral use doc is missing
    }
  }

  return {
    id: docRef.id,
    ...payload,
  };
}

/**
 * Marks a user's seat payment as submitted/pending_verification (when they paste
 * their Cashfree payment/order ID) OR completed (when returning via verified redirect),
 * and updates referral reward counters for the person who referred them.
 */
export async function submitPaymentConfirmation(params: {
  profile: UserProfile;
  cashfreeRefId?: string;
  markCompleted?: boolean;
}): Promise<void> {
  const { profile, cashfreeRefId, markCompleted = false } = params;
  const now = new Date().toISOString();
  const nextStatus = markCompleted ? 'completed' : 'pending_verification';

  let paymentId = profile.lastPaymentId || null;

  if (!paymentId) {
    const created = await recordSeatPaymentInitiated(profile);
    paymentId = created.id;
  }

  await updateDoc(doc(db, 'payments', paymentId), {
    status: nextStatus,
    cashfreeRefId: cashfreeRefId?.trim() || null,
    updatedAt: now,
  });

  await updateDoc(doc(db, 'users', profile.uid), {
    seatStatus: nextStatus,
    lastPaymentId: paymentId,
  });

  // Track referral reward status so the referrer can be rewarded
  if (profile.referredByCode && profile.referredByUid) {
    try {
      await updateDoc(doc(db, 'referralCodes', profile.referredByCode, 'uses', profile.uid), {
        paymentId,
        paymentStatus: nextStatus,
        cashfreeRefId: cashfreeRefId?.trim() || null,
        paymentUpdatedAt: now,
      });

      if (markCompleted) {
        await updateDoc(doc(db, 'users', profile.referredByUid), {
          paidReferralCount: increment(1),
        });
        await updateDoc(doc(db, 'referralCodes', profile.referredByCode), {
          paidUsedCount: increment(1),
        });
      }
    } catch (err) {
      console.warn('Could not update referrer payment status:', err);
    }
  }
}

/**
 * Fetches the signed-in user's payment history from Firestore.
 */
export async function fetchUserPayments(uid: string): Promise<PaymentRecord[]> {
  try {
    const q = query(collection(db, 'payments'), where('uid', '==', uid));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as Omit<PaymentRecord, 'id'>) }))
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  } catch {
    return [];
  }
}

/**
 * Detects Cashfree return URL query params (?payment=success, ?cf_status=SUCCESS, etc.).
 */
export function getPaymentReturnStatus(): {
  isReturnSuccess: boolean;
  refId: string | null;
} {
  if (typeof window === 'undefined') {
    return { isReturnSuccess: false, refId: null };
  }
  const params = new URLSearchParams(window.location.search);
  const status = (
    params.get('payment') ||
    params.get('cf_status') ||
    params.get('payment_status') ||
    ''
  ).toLowerCase();
  const refId =
    params.get('order_id') ||
    params.get('cf_payment_id') ||
    params.get('reference_id') ||
    null;

  return {
    isReturnSuccess: status === 'success' || status === 'paid' || status === 'completed',
    refId,
  };
}
