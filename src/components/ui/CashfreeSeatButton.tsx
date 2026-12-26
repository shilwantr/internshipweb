import React, { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import {
  CASHFREE_BRAND_LOGO,
  CASHFREE_PAYMENT_URL,
  CASHFREE_WORDMARK_LOGO,
  recordSeatPaymentInitiated,
} from '../../services/paymentService';

interface CashfreeSeatButtonProps {
  compact?: boolean;
  className?: string;
}

export function CashfreeSeatButton({ compact = false, className = '' }: CashfreeSeatButtonProps) {
  const { profile, setProfileDirect } = useAuth();
  const [recording, setRecording] = useState(false);

  const isCompleted = profile?.seatStatus === 'completed';

  const handleClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isCompleted) return;

    // If signed out, open the Cashfree payment form directly
    if (!profile) {
      return;
    }

    e.preventDefault();
    setRecording(true);
    try {
      const payment = await recordSeatPaymentInitiated(profile);
      setProfileDirect({
        ...profile,
        seatStatus: 'initiated',
        lastPaymentId: payment.id,
      });
    } catch (err) {
      console.warn('Could not log payment intent before redirect:', err);
    } finally {
      setRecording(false);
      window.open(CASHFREE_PAYMENT_URL, '_blank', 'noopener,noreferrer');
    }
  };

  if (isCompleted) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 border border-[#28aa0d] bg-[#eef9ec] text-[#1c7a09] font-sans font-semibold whitespace-nowrap shrink-0 ${
          compact ? 'px-2.5 py-1 text-xs rounded-xl' : 'px-3.5 py-2 text-sm rounded-xl w-full justify-center'
        } ${className}`}
      >
        <CheckCircle2 className={compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
        <span>Seat Reserved</span>
      </span>
    );
  }

  return (
    <a
      href={CASHFREE_PAYMENT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="Reserve a Seat — Powered by Cashfree"
      style={{ background: '#28aa0d', textDecoration: 'none' }}
      className={`inline-flex items-center border border-black rounded-[12px] sm:rounded-[15px] cursor-pointer hover:brightness-105 active:translate-y-[1px] transition shrink-0 ${
        compact ? 'px-1.5 sm:px-2 py-1 gap-1 sm:gap-1.5' : 'px-3 py-2 gap-2.5 w-fit'
      } ${className}`}
    >
      {recording ? (
        <Loader2
          className={`text-white animate-spin shrink-0 ${compact ? 'w-4 h-4 sm:w-5 sm:h-5' : 'w-8 h-8'}`}
        />
      ) : (
        <img
          src={CASHFREE_BRAND_LOGO}
          alt="logo"
          className={compact ? 'w-5 h-5 sm:w-6 sm:h-6 object-contain shrink-0' : 'w-10 h-10 object-contain shrink-0'}
        />
      )}
      <div
        className={`flex flex-col items-center justify-center leading-tight ${
          compact ? 'pr-0.5' : 'mx-1.5'
        }`}
        style={{ fontFamily: 'Verdana, sans-serif', color: '#fff' }}
      >
        <span className={compact ? 'text-[10px] sm:text-[11px] font-semibold whitespace-nowrap' : 'text-[14px] mb-1 whitespace-nowrap'}>
          <span className="sm:hidden">Reserve</span>
          <span className="hidden sm:inline">Reserve a Seat</span>
        </span>
        <span
          className={`inline-flex items-center gap-1 whitespace-nowrap ${
            compact ? 'hidden sm:inline-flex text-[8px] opacity-95' : 'text-[10px]'
          }`}
        >
          <span>Powered By Cashfree</span>
          <img
            src={CASHFREE_WORDMARK_LOGO}
            alt="Cashfree"
            className={compact ? 'w-3 h-3 align-middle' : 'w-4 h-4 align-middle'}
          />
        </span>
      </div>
    </a>
  );
}
