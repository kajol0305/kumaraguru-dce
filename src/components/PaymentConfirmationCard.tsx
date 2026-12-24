import React, { useState } from 'react';
import { doc, updateDoc } from 'firebase/firestore';
import {
  AlertCircle,
  Copy,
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
  const [copied, setCopied] = useState(false);
  const [confirmedCheck, setConfirmedCheck] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const paymentUrl = PAYMENT_LINKS[track];

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = txnId.trim();
    if (!/^(?=.*\d)[A-Za-z0-9/_-]{6,45}$/.test(cleaned)) {
      setErr('Enter the ID exactly as on your receipt: 6 to 45 letters and numbers, no spaces.');
      return;
    }
    if (!confirmedCheck) {
      setErr('Tick the box to confirm you have paid.');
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
      console.error(error);
      setErr('Your payment ID could not be saved. Check your internet connection and try again. If it keeps happening, call the event lead.');
    } finally {
      setSubmitting(false);
    }
  };

  const copyReference = () => {
    navigator.clipboard?.writeText(referenceId).then(() => setCopied(true), () => setCopied(false));
  };

  return (
    <div className="panel overflow-hidden text-white">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-black/25 p-5 text-white">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm text-white/75">
            <Lock className="h-4 w-4" /> Pass locked until payment
          </p>
          <h3 className="mt-1 text-2xl">{trackLabel.split(' (')[0]}</h3>
          <p className="break-words text-sm text-white/75">
            {fullName}
            {organization ? `, ${organization}` : ''}
          </p>
        </div>
        <p className="font-display text-5xl font-extrabold">{feeLabel}</p>
      </div>

      <ol className="divide-y divide-white/10">
        <li className="space-y-3 p-5">
          <h4 className="font-display text-xl font-bold">1. Pay on the Kumaraguru portal</h4>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-white/30 px-3 py-2">
            <span className="text-sm">
              Your reference <strong className="font-semibold">{referenceId}</strong>
            </span>
            <button type="button" onClick={copyReference} className="inline-flex items-center gap-1 link text-sm">
              <Copy className="h-4 w-4" /> {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          {paymentUrl && (
            <a href={paymentUrl} target="_blank" rel="noreferrer" className="btn-red w-full">
              <CreditCard className="h-5 w-5" /> Pay {feeLabel} <ExternalLink className="h-4 w-4" />
            </a>
          )}
          <p className="text-sm text-white/60">Opens events.kumaraguru.in in a new tab. Come back here after paying.</p>
        </li>

        <li className="p-5">
          <form onSubmit={handleConfirm} className="space-y-3">
            <h4 className="font-display text-xl font-bold">2. Enter your payment ID</h4>
            {err && (
              <p role="alert" className="notice flex gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red" /> {err}
              </p>
            )}
            <label className="block">
              <span className="label">Transaction ID, receipt number or UTR</span>
              <input
                type="text"
                required
                maxLength={45}
                value={txnId}
                onChange={(e) => setTxnId(e.target.value)}
                autoComplete="off"
                className="field"
              />
            </label>
            <label className="flex cursor-pointer items-start gap-2.5 text-sm">
              <input
                type="checkbox"
                required
                checked={confirmedCheck}
                onChange={(e) => setConfirmedCheck(e.target.checked)}
                className="mt-1 h-4 w-4 accent-red"
              />
              <span>I have paid {feeLabel} and this ID is from my own receipt.</span>
            </label>
            <button type="submit" disabled={submitting} className="btn-ink w-full">
              {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <QrCode className="h-5 w-5" />}
              {submitting ? 'Creating your pass…' : 'Get my entry pass'}
            </button>
          </form>
        </li>
      </ol>
    </div>
  );
};
