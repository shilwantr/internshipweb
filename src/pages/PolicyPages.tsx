import React, { useState } from 'react';
import { ArrowLeft, Check, Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import type { AppPage } from '../types';
import { useAuth } from '../context/AuthContext';
import { CashfreeSeatButton } from '../components/ui/CashfreeSeatButton';
import { ComicButton } from '../components/ui/ComicButton';

interface PolicyPageProps {
  onNavigate: (page: AppPage) => void;
}

export const SERVICE_PLANS = [
  {
    id: 'seat-reservation',
    name: 'Cohort Seat Reservation',
    priceInr: '₹49',
    billing: 'One-time reservation fee',
    tag: 'Most Popular',
    description:
      'Reserve your verified seat in the upcoming Sunday Student Edition build cohort, unlock your referral tracker, and receive priority onboarding.',
    features: [
      'Confirmed seat in the active UG build cohort',
      'Referral link & reward tracking dashboard',
      'Curated internship digest & deadline alerts',
      'Access to weekend project squad matching',
    ],
  },
  {
    id: 'resume-review',
    name: '1:1 Resume & Portfolio Review',
    priceInr: '₹199',
    billing: 'Per session',
    tag: 'Mentorship',
    description:
      'Detailed line-by-line feedback on your resume, GitHub projects, and LinkedIn profile from a senior engineer or product designer.',
    features: [
      '30-minute live review call with a mentor',
      'Written red-pen action checklist',
      'Project framing tips for recruiters',
      'Follow-up check after edits',
    ],
  },
  {
    id: 'cohort-pass',
    name: 'Full Placement Readiness Pass',
    priceInr: '₹999',
    billing: 'Per semester',
    tag: 'Complete Track',
    description:
      'Structured semester-long guidance covering guided project blueprints, mock interviews, resume reviews, and internship application support.',
    features: [
      'Includes Cohort Seat Reservation',
      '2 live mock interviews (DSA / Frontend / Product)',
      '2 line-by-line resume & portfolio reviews',
      'Priority mentor office hours for the semester',
    ],
  },
];

function PolicyShell({
  eyebrow,
  title,
  updated,
  onNavigate,
  children,
}: {
  eyebrow: string;
  title: string;
  updated?: string;
  onNavigate: (page: AppPage) => void;
  children: React.ReactNode;
}) {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1.5 text-sm font-sans font-semibold text-ink-muted hover:text-comic-red cursor-pointer mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </button>

      <header className="border-b-2 border-ink pb-5 mb-8">
        <p className="font-editorial italic text-sm text-comic-red">{eyebrow}</p>
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-ink mt-1 tracking-tight">
          {title}
        </h1>
        {updated && (
          <p className="text-xs font-sans text-ink-muted mt-2">
            Last updated: {updated}
          </p>
        )}
      </header>

      <div className="space-y-6 font-sans text-sm sm:text-base text-ink/90 leading-relaxed">
        {children}
      </div>
    </section>
  );
}

export function PricingPage({ onNavigate }: PolicyPageProps) {
  const { profile, openAuthModal } = useAuth();

  return (
    <PolicyShell
      eyebrow="Products & Services · All prices in INR (₹)"
      title="Programs & Pricing"
      updated="December 2026"
      onNavigate={onNavigate}
    >
      <p className="font-editorial text-base sm:text-lg text-ink-muted">
        <strong>The UG Backpage (addstill.in)</strong> offers practical undergraduate career
        readiness services, mentorship sessions, and structured cohort programs. All pricing
        below is listed in <strong>Indian Rupees (INR / ₹)</strong> inclusive of applicable taxes.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        {SERVICE_PLANS.map((plan) => (
          <div
            key={plan.id}
            className="bg-[#FEFCF8] border-2 border-ink shadow-[4px_4px_0px_#191716] p-5 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <span className="inline-block text-[11px] font-sans font-semibold uppercase tracking-wider px-2 py-0.5 border border-ink/40 bg-paper text-comic-red">
                {plan.tag}
              </span>
              <h2 className="font-editorial text-xl font-bold text-ink leading-snug">
                {plan.name}
              </h2>
              <div>
                <p className="font-editorial text-3xl font-bold text-ink tabular-nums">
                  {plan.priceInr}{' '}
                  <span className="text-xs font-sans font-semibold text-ink-muted uppercase">
                    INR
                  </span>
                </p>
                <p className="text-xs text-ink-muted">{plan.billing}</p>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">{plan.description}</p>
              <ul className="space-y-2 pt-2 border-t border-ink-faint text-xs text-ink">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#28aa0d] shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              {profile ? (
                <div className="flex justify-center">
                  <CashfreeSeatButton />
                </div>
              ) : (
                <ComicButton
                  variant="primary"
                  size="sm"
                  className="w-full justify-center"
                  onClick={() => openAuthModal('register')}
                >
                  Sign In to Reserve
                </ComicButton>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-paper-alt border border-ink/30 text-xs text-ink-muted flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#28aa0d] shrink-0" />
          Payments are processed securely in INR (₹) via Cashfree Payments.
        </span>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => onNavigate('refunds')}
            className="underline hover:text-ink cursor-pointer"
          >
            Refunds & Cancellations
          </button>
          <button
            type="button"
            onClick={() => onNavigate('terms')}
            className="underline hover:text-ink cursor-pointer"
          >
            Terms & Conditions
          </button>
        </div>
      </div>
    </PolicyShell>
  );
}

export function ContactPage({ onNavigate }: PolicyPageProps) {
  const [sent, setSent] = useState(false);

  return (
    <PolicyShell
      eyebrow="Support & Merchant Information"
      title="Contact Us"
      updated="December 2026"
      onNavigate={onNavigate}
    >
      <p className="font-editorial text-base sm:text-lg text-ink-muted">
        Have a question about seat reservations, mentorship sessions, referral rewards, or
        payments? Reach out to the <strong>The UG Backpage (addstill.in)</strong> team using the
        details below.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 bg-[#FEFCF8] border-2 border-ink space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-comic-red">
            <Mail className="w-4 h-4" />
            Email Support
          </div>
          <a
            href="mailto:royshilwant@gmail.com"
            className="font-sans text-base font-semibold text-ink hover:text-comic-blue"
          >
            royshilwant@gmail.com
          </a>
          <p className="text-xs text-ink-muted">For billing, refunds, and account queries.</p>
        </div>

        <div className="p-5 bg-[#FEFCF8] border-2 border-ink space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-comic-blue">
            <Phone className="w-4 h-4" />
            Phone / WhatsApp
          </div>
          <p className="font-sans text-base font-semibold text-ink">+91 98765 43210</p>
          <p className="text-xs text-ink-muted">Please mention your User ID or Cashfree Order ID.</p>
        </div>

        <div className="p-5 bg-[#FEFCF8] border-2 border-ink space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink">
            <Clock className="w-4 h-4" />
            Support Hours
          </div>
          <p className="font-sans text-sm font-semibold text-ink">
            Monday – Saturday, 10:00 AM – 6:30 PM IST
          </p>
          <p className="text-xs text-ink-muted">Typical email response within 24 business hours.</p>
        </div>

        <div className="p-5 bg-[#FEFCF8] border-2 border-ink space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink">
            <MapPin className="w-4 h-4" />
            Operating Address
          </div>
          <p className="font-sans text-sm font-semibold text-ink">
            The UG Backpage · addstill.in
          </p>
          <p className="text-xs text-ink-muted">India (Online Student Mentorship & Cohort Platform)</p>
        </div>
      </div>

      <div className="p-6 bg-[#FEFCF8] border-2 border-ink shadow-[4px_4px_0px_#191716] space-y-4">
        <h2 className="font-editorial text-xl font-bold text-ink">Send a Quick Message</h2>
        {sent ? (
          <div className="p-4 bg-[#eef9ec] border border-[#28aa0d] text-sm text-[#1c7a09] font-medium">
            Thank you! Your message has been noted. For urgent payment support, please email{' '}
            <a href="mailto:royshilwant@gmail.com" className="underline font-semibold">
              royshilwant@gmail.com
            </a>
            .
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-3"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Your Name"
                className="w-full px-3 py-2 border border-ink/50 bg-paper text-sm text-ink"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                className="w-full px-3 py-2 border border-ink/50 bg-paper text-sm text-ink"
              />
            </div>
            <textarea
              required
              rows={3}
              placeholder="How can we help you? (Include your Order ID if related to a payment)"
              className="w-full px-3 py-2 border border-ink/50 bg-paper text-sm text-ink"
            />
            <ComicButton type="submit" variant="primary" size="sm">
              Submit Inquiry
            </ComicButton>
          </form>
        )}
      </div>
    </PolicyShell>
  );
}

export function TermsPage({ onNavigate }: PolicyPageProps) {
  return (
    <PolicyShell
      eyebrow="Legal & Platform Agreement"
      title="Terms & Conditions"
      updated="December 2026"
      onNavigate={onNavigate}
    >
      <p>
        Welcome to <strong>The UG Backpage (addstill.in)</strong>. By accessing this website,
        creating an account, or purchasing any student mentorship, cohort, or seat reservation
        service, you agree to be bound by these Terms & Conditions.
      </p>

      <div className="space-y-2">
        <h2 className="font-editorial text-xl font-bold text-ink">1. Services & Pricing (INR)</h2>
        <p>
          We provide digital career guidance, project blueprints, resume & portfolio reviews, and
          cohort seat reservations for undergraduate students. All prices are displayed clearly in{' '}
          <strong>Indian Rupees (INR / ₹)</strong> on our{' '}
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="text-comic-blue underline cursor-pointer"
          >
            Programs & Pricing
          </button>{' '}
          page. Payments are processed securely through <strong>Cashfree Payments</strong>.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="font-editorial text-xl font-bold text-ink">2. User Accounts & Referrals</h2>
        <p>
          Users may register using Google Sign-In (with a valid mobile number) or a mobile number
          and password. You are responsible for maintaining the confidentiality of your credentials.
          Each account receives a unique 6-character referral code. Referral rewards apply only
          to genuine, first-time registrations and verified completed payments. Self-referrals or
          spam accounts are disqualified.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="font-editorial text-xl font-bold text-ink">3. Delivery of Services</h2>
        <p>
          All services are delivered digitally online via email, scheduled video calls, and cohort
          workspace access. Upon successful payment, seat reservation status is updated on your
          member profile and confirmation is sent to your registered contact details.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="font-editorial text-xl font-bold text-ink">4. Acceptable Use</h2>
        <p>
          You agree not to misuse the platform, attempt unauthorized access to other users’
          accounts or payment records, copy paid mentorship materials for commercial resale, or
          engage in abusive behavior toward mentors or peers.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="font-editorial text-xl font-bold text-ink">5. Contact & Grievance</h2>
        <p>
          For any questions regarding these Terms & Conditions, please contact us at{' '}
          <a href="mailto:royshilwant@gmail.com" className="text-comic-blue underline">
            royshilwant@gmail.com
          </a>{' '}
          or visit our{' '}
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-comic-blue underline cursor-pointer"
          >
            Contact Us
          </button>{' '}
          page.
        </p>
      </div>
    </PolicyShell>
  );
}

export function RefundsPage({ onNavigate }: PolicyPageProps) {
  return (
    <PolicyShell
      eyebrow="Billing & Protection Policy"
      title="Refunds & Cancellations"
      updated="December 2026"
      onNavigate={onNavigate}
    >
      <p>
        At <strong>The UG Backpage (addstill.in)</strong>, we aim to provide transparent and fair
        billing for all student programs and mentorship services paid in{' '}
        <strong>INR (₹)</strong> via Cashfree Payments.
      </p>

      <div className="space-y-2">
        <h2 className="font-editorial text-xl font-bold text-ink">1. Cancellation Window</h2>
        <ul className="list-disc pl-6 space-y-1.5">
          <li>
            <strong>Cohort Seat Reservation (₹49 INR):</strong> You may cancel within{' '}
            <strong>48 hours</strong> of payment if the cohort has not yet started to receive a
            full refund.
          </li>
          <li>
            <strong>1:1 Mentorship / Resume Review (₹199 INR):</strong> Cancellations or
            reschedules made at least <strong>24 hours before</strong> the scheduled session are
            eligible for a full refund or free reschedule.
          </li>
          <li>
            <strong>Full Placement Readiness Pass (₹999 INR):</strong> Cancellations requested
            within <strong>7 days of purchase</strong> (and before attending more than one live
            session) qualify for a full refund.
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h2 className="font-editorial text-xl font-bold text-ink">2. Duplicate or Failed Payments</h2>
        <p>
          If an amount is debited from your bank/UPI account for a failed transaction or you were
          accidentally charged twice, the duplicate/failed amount will be automatically refunded
          after verification with Cashfree Payments.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="font-editorial text-xl font-bold text-ink">3. How to Request a Refund</h2>
        <p>
          Email{' '}
          <a href="mailto:royshilwant@gmail.com" className="text-comic-blue underline">
            royshilwant@gmail.com
          </a>{' '}
          with your <strong>registered name, mobile number, User ID, and Cashfree Order /
          Payment ID</strong>.
        </p>
      </div>

      <div className="space-y-2">
        <h2 className="font-editorial text-xl font-bold text-ink">4. Refund Processing Timeline</h2>
        <p>
          Once approved, refunds are initiated within <strong>2 business days</strong> and
          credited back to your original payment method (UPI / Card / Net Banking) within{' '}
          <strong>5–7 business days</strong>, depending on your bank or payment provider.
        </p>
      </div>
    </PolicyShell>
  );
}
