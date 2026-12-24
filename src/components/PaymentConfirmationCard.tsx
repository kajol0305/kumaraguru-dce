import React, { useState } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Loader2,
  Lock,
  QrCode,
} from 'lucide-react';
import { PAYMENT_LINKS } from '../data/dceData';
import { db } from '../lib/firebase';
import { RegistrationRecord, RegistrationTrack } from '../types/registration';
import { buildRegistrationQrPayload } from './QrPassCard';

interface PaymentConfirmationCardProps {
  docId: string;
  uid: string;
  referenceId: string;
  fullName: string;
  track: RegistrationTrack;
  trackLabel: string;
  feeLabel: string;
  regimentNumber?: string;
  organization?: string;
  onConfirmed: (paymentStatus: string, qrPayload: string) => void;
}

export const PaymentConfirmationCard: React.FC<PaymentConfirmationCardProps> = ({
  docId,
  uid,
  referenceId,
  fullName,
  track,
  trackLabel,
  feeLabel,
  regimentNumber,
  organization,
  onConfirmed,
}) => {
  const [txnId, setTxnId] = useState('');
  const [openedGateway, setOpenedGateway] = useState(false);
  const [confirmedCheck, setConfirmedCheck] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const paymentUrl = PAYMENT_LINKS[track];

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = txnId.trim();
    if (cleaned.length < 4 || cleaned.length > 45) {
      setErr('Please enter a valid Payment Transaction / Receipt ID (4–45 characters).');
      return;
    }
    if (!confirmedCheck) {
      setErr('Please tick the payment completion confirmation checkbox.');
      return;
    }

    setSubmitting(true);
    setErr(null);

    const nextPaymentStatus = `Paid · Ref: ${cleaned}`;
    const nextQrPayload = buildRegistrationQrPayload({
      referenceId,
      track,
      fullName,
      regimentNumber,
      organization,
    });

    try {
      await updateDoc(doc(db, 'registrations', docId), {
        paymentStatus: nextPaymentStatus,
        qrPayload: nextQrPayload,
      });

      try {
        const raw = localStorage.getItem(`dce_regs_${uid}`);
        if (raw) {
          const parsed = JSON.parse(raw) as RegistrationRecord[];
          const updated = parsed.map((r) =>
            r.id === docId || r.referenceId === referenceId
              ? { ...r, paymentStatus: nextPaymentStatus, qrPayload: nextQrPayload }
              : r
          );
          localStorage.setItem(`dce_regs_${uid}`, JSON.stringify(updated));
        }
      } catch {
        // ignore localStorage write errors
      }

      onConfirmed(nextPaymentStatus, nextQrPayload);
    } catch (error) {
      setErr(
        error instanceof Error
          ? error.message
          : 'Could not confirm payment. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl bg-[#1b1b1b] text-[#ffffff] border-2 border-[#cc332e]/70 overflow-hidden shadow-xl">
      <div className="px-4 py-2.5 bg-[#252525] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#cc332e]">
          <Lock className="w-3.5 h-3.5" />
          <span>QR Locked · Complete Payment &amp; Confirm</span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-[#cc332e]/20 text-[#cc332e] text-[10px] font-extrabold uppercase">
          Awaiting Payment
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-[11px] font-mono font-extrabold tracking-widest text-[#cc332e]">
              {referenceId}
            </div>
            <div className="text-base font-black text-[#ffffff]">{trackLabel}</div>
            <div className="text-xs text-white/75">
              <strong>{fullName}</strong>
              {organization ? ` · ${organization}` : ''}
            </div>
          </div>

          <div className="sm:text-right">
            <div className="text-[10px] font-bold uppercase tracking-widest text-white/60">
              Fee Due
            </div>
            <div className="text-2xl font-black text-[#cc332e]">{feeLabel}</div>
          </div>
        </div>

        {/* Step 1: Pay at Kumaraguru Gateway */}
        <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 space-y-2.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-white/90">
            Step 1: Complete Payment on Official Portal
          </div>
          <p className="text-xs text-white/70 leading-relaxed">
            Your Entry QR Pass will be generated only after fee payment is completed and confirmed below.
          </p>
          {paymentUrl && (
            <a
              href={paymentUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpenedGateway(true)}
              className="btn-shine inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold transition-colors"
            >
              <CreditCard className="w-4 h-4" />
              <span>Proceed to Payment ({feeLabel})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          {openedGateway && (
            <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold ml-0 sm:ml-3">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Payment portal opened — enter receipt ID below once paid.</span>
            </div>
          )}
        </div>

        {/* Step 2: Enter Transaction ID & Confirm */}
        <form
          onSubmit={handleConfirm}
          className="rounded-xl bg-white/5 border border-white/15 p-3.5 space-y-3"
        >
          <div className="text-xs font-extrabold uppercase tracking-wider text-white/90">
            Step 2: Confirm Payment to Generate QR Pass
          </div>

          {err && (
            <div className="rounded-xl bg-[#cc332e]/20 border border-[#cc332e] p-2.5 flex items-start gap-2 text-xs text-white">
              <AlertCircle className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
              <span>{err}</span>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-white/80 mb-1">
              Payment Transaction ID / Receipt / UTR Number *
            </label>
            <input
              type="text"
              required
              minLength={4}
              maxLength={45}
              value={txnId}
              onChange={(e) => setTxnId(e.target.value)}
              placeholder="e.g. TXN84920174 or UPI Ref No."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#121212] border border-white/20 text-sm font-mono text-[#ffffff] placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
            />
          </div>

          <label className="flex items-start gap-2 text-xs text-white/80 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={confirmedCheck}
              onChange={(e) => setConfirmedCheck(e.target.checked)}
              className="mt-0.5 accent-[#cc332e]"
            />
            <span>
              I confirm that I have completed the {feeLabel} payment on{' '}
              <span className="font-mono text-white">events.kumaraguru.in</span> and entered the valid Transaction ID.
            </span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl bg-[#ffffff] hover:bg-[#cc332e] text-[#252525] hover:text-[#ffffff] disabled:opacity-60 text-xs font-extrabold uppercase tracking-wider transition-colors"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Confirming Payment &amp; Generating QR...</span>
              </>
            ) : (
              <>
                <QrCode className="w-4 h-4" />
                <span>Confirm Payment &amp; Generate QR Pass</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
