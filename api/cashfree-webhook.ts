import crypto from 'crypto';
import type { IncomingMessage, ServerResponse } from 'http';
import { cert, getApps, initializeApp, type ServiceAccount } from 'firebase-admin/app';
import {
  FieldValue,
  getFirestore,
  type Firestore,
  type QueryDocumentSnapshot,
} from 'firebase-admin/firestore';

function readRawBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, statusCode: number, body: Record<string, unknown>) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

function verifyCashfreeSignature(
  rawBody: string,
  timestamp: string | undefined,
  signature: string | undefined,
  secretKey: string
): boolean {
  if (!timestamp || !signature || !secretKey) return false;

  const expected = crypto
    .createHmac('sha256', secretKey)
    .update(`${timestamp}${rawBody}`)
    .digest('base64');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const receivedBuf = Buffer.from(signature, 'utf8');

  if (expectedBuf.length !== receivedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}

function getFirestoreAdmin(): Firestore | null {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;

  if (!getApps().length) {
    const serviceAccount = JSON.parse(raw) as ServiceAccount;
    initializeApp({
      credential: cert(serviceAccount),
    });
  }
  return getFirestore();
}

function normalizePhone(input?: string | null): string | null {
  if (!input) return null;
  const digits = String(input).replace(/\D/g, '');
  if (digits.length < 10) return null;
  return digits.slice(-10);
}

interface CashfreePayload {
  type?: string;
  data?: {
    order?: {
      order_id?: string;
      order_status?: string;
      order_amount?: number;
      order_currency?: string;
      transaction_id?: string | number;
      customer_details?: {
        customer_phone?: string;
        customer_email?: string;
        customer_name?: string;
      };
    };
    payment?: {
      cf_payment_id?: string | number;
      payment_status?: string;
      payment_amount?: number;
      payment_currency?: string;
    };
    customer_details?: {
      customer_phone?: string;
      customer_email?: string;
      customer_name?: string;
    };
    form?: {
      form_id?: string;
      cf_form_id?: string;
    };
  };
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  // Health check so visiting the URL in a browser confirms the endpoint is live
  if (req.method === 'GET') {
    return sendJson(res, 200, {
      ok: true,
      endpoint: 'cashfree-webhook',
      configured: {
        cashfreeSecret: Boolean(process.env.CASHFREE_SECRET_KEY),
        firebaseAdmin: Boolean(process.env.FIREBASE_SERVICE_ACCOUNT_JSON),
      },
    });
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  const rawBody = await readRawBody(req);
  const signature = req.headers['x-webhook-signature'] as string | undefined;
  const timestamp = req.headers['x-webhook-timestamp'] as string | undefined;
  const secretKey = process.env.CASHFREE_SECRET_KEY;

  if (secretKey) {
    const valid = verifyCashfreeSignature(rawBody, timestamp, signature, secretKey);
    if (!valid) {
      return sendJson(res, 401, { error: 'Invalid webhook signature' });
    }
  }

  let payload: CashfreePayload;
  try {
    payload = JSON.parse(rawBody) as CashfreePayload;
  } catch {
    return sendJson(res, 400, { error: 'Invalid JSON payload' });
  }

  const orderStatus = String(
    payload.data?.order?.order_status || payload.data?.payment?.payment_status || ''
  ).toUpperCase();

  const isPaid = orderStatus === 'PAID' || orderStatus === 'SUCCESS';
  if (!isPaid) {
    return sendJson(res, 200, { ok: true, ignored: true, status: orderStatus || 'UNKNOWN' });
  }

  const customer = payload.data?.order?.customer_details || payload.data?.customer_details;
  const phone = normalizePhone(customer?.customer_phone);
  const email = customer?.customer_email?.toLowerCase().trim() || null;
  const cashfreeRefId = String(
    payload.data?.payment?.cf_payment_id ||
      payload.data?.order?.transaction_id ||
      payload.data?.order?.order_id ||
      ''
  ).trim();
  const amount =
    payload.data?.payment?.payment_amount ?? payload.data?.order?.order_amount ?? null;
  const currency =
    payload.data?.payment?.payment_currency || payload.data?.order?.order_currency || 'INR';

  const db = getFirestoreAdmin();
  if (!db) {
    return sendJson(res, 200, {
      ok: true,
      note: 'Webhook received and verified, but FIREBASE_SERVICE_ACCOUNT_JSON is not set yet.',
    });
  }

  try {
    const now = new Date().toISOString();
    let userDoc: QueryDocumentSnapshot | null = null;

    if (phone) {
      const byPhone = await db.collection('users').where('mobile', '==', phone).limit(1).get();
      if (!byPhone.empty) userDoc = byPhone.docs[0];
    }

    if (!userDoc && email) {
      const byEmail = await db.collection('users').where('email', '==', email).limit(1).get();
      if (!byEmail.empty) userDoc = byEmail.docs[0];
    }

    if (!userDoc) {
      // Save unmatched webhook record so no paid transaction is ever lost
      await db.collection('payments').add({
        uid: null,
        userId: null,
        userName: customer?.customer_name || null,
        mobile: phone,
        email,
        referredByCode: null,
        referredByUid: null,
        cashfreeRefId: cashfreeRefId || null,
        amount,
        currency,
        status: 'completed',
        source: 'cashfree_webhook_unmatched',
        createdAt: now,
        updatedAt: now,
      });
      return sendJson(res, 200, { ok: true, matched: false });
    }

    const userData = userDoc.data() as {
      uid: string;
      userId: string;
      name: string;
      mobile: string;
      email?: string | null;
      referredByCode?: string | null;
      referredByUid?: string | null;
      seatStatus?: string;
      lastPaymentId?: string | null;
    };

    const alreadyCompleted = userData.seatStatus === 'completed';
    let paymentId = userData.lastPaymentId || null;

    if (paymentId) {
      await db.collection('payments').doc(paymentId).set(
        {
          status: 'completed',
          cashfreeRefId: cashfreeRefId || null,
          amount,
          currency,
          verifiedByWebhook: true,
          updatedAt: now,
        },
        { merge: true }
      );
    } else {
      const created = await db.collection('payments').add({
        uid: userData.uid,
        userId: userData.userId,
        userName: userData.name,
        mobile: userData.mobile,
        email: userData.email || email,
        referredByCode: userData.referredByCode || null,
        referredByUid: userData.referredByUid || null,
        cashfreeRefId: cashfreeRefId || null,
        amount,
        currency,
        status: 'completed',
        verifiedByWebhook: true,
        createdAt: now,
        updatedAt: now,
      });
      paymentId = created.id;
    }

    await db.collection('users').doc(userDoc.id).update({
      seatStatus: 'completed',
      lastPaymentId: paymentId,
    });

    // Credit referrer only once per referred user
    if (!alreadyCompleted && userData.referredByCode && userData.referredByUid) {
      await db
        .collection('referralCodes')
        .doc(userData.referredByCode)
        .collection('uses')
        .doc(userData.uid)
        .set(
          {
            paymentId,
            paymentStatus: 'completed',
            cashfreeRefId: cashfreeRefId || null,
            paymentUpdatedAt: now,
          },
          { merge: true }
        );

      await db.collection('users').doc(userData.referredByUid).update({
        paidReferralCount: FieldValue.increment(1),
      });

      await db.collection('referralCodes').doc(userData.referredByCode).update({
        paidUsedCount: FieldValue.increment(1),
      });
    }

    return sendJson(res, 200, { ok: true, matched: true, paymentId });
  } catch (err) {
    console.error('Cashfree webhook error:', err);
    return sendJson(res, 500, { error: 'Internal webhook processing error' });
  }
}
