import React, { useEffect, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  Loader2,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  calculateRegistrationFee,
  EVENT_DATES,
  formatFee,
  PAYMENT_LINKS,
} from '../data/dceData';
import { db } from '../lib/firebase';
import { ParticipantType, RegistrationTrack } from '../types/registration';
import { DceAccentStripe } from './BrandMarks';

interface RegistrationModalProps {
  isOpen: boolean;
  initialTrack: RegistrationTrack;
  onClose: () => void;
}

const TRACK_LABELS: Record<Exclude<RegistrationTrack, 'warfare-fitness'>, string> = {
  'warfare-drill': 'Warfare: Drill (₹450)',
  'warfare-ot': 'Warfare: OT (₹200)',
  triquest: 'TriQuest (₹500)',
  visitor: 'Officer Conclave (Will update soon)',
  sponsor: 'Exhibition Stall / Partner',
};

const NCC_RANKS = ['CDT', 'LCPL', 'CPL', 'SGT', 'CQMS', 'CSM', 'JUO', 'SUO'];
const NCC_WINGS = ['Army Wing', 'Navy Wing', 'Air Wing'];

function generateReferenceId(track: RegistrationTrack): string {
  const prefixes: Record<RegistrationTrack, string> = {
    triquest: 'TQ',
    'warfare-ot': 'WOT',
    'warfare-drill': 'WDR',
    'warfare-fitness': 'WFT',
    visitor: 'SES',
    sponsor: 'SP',
  };
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `DCE-${prefixes[track]}-${rand}`;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  initialTrack,
  onClose,
}) => {
  const normalizedInitial =
    initialTrack === 'warfare-fitness' ? 'warfare-ot' : initialTrack;

  const [track, setTrack] = useState<RegistrationTrack>(normalizedInitial);
  const [participantType, setParticipantType] = useState<ParticipantType>('ncc-cadet');
  const [regimentNumber, setRegimentNumber] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [alternatePhone, setAlternatePhone] = useState('');
  const [gender, setGender] = useState('Male');
  const [organization, setOrganization] = useState('');
  const [departmentYear, setDepartmentYear] = useState('');
  const [nccWing, setNccWing] = useState('Army Wing');
  const [nccRank, setNccRank] = useState('CDT');
  const [contingentSize, setContingentSize] = useState('');
  const [sponsorCategory, setSponsorCategory] = useState('SSB Coaching Institution');
  const [notes, setNotes] = useState('');
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedRef, setSavedRef] = useState<{
    referenceId: string;
    fullName: string;
    track: RegistrationTrack;
    feeLabel: string;
    regimentNumber: string;
  } | null>(null);

  useEffect(() => {
    const nextTrack = initialTrack === 'warfare-fitness' ? 'warfare-ot' : initialTrack;
    setTrack(nextTrack);
    if (nextTrack === 'warfare-drill' || nextTrack === 'warfare-ot') {
      setParticipantType('ncc-cadet');
    }
    setSavedRef(null);
    setErrorMsg(null);
    setDeclarationAccepted(false);
  }, [initialTrack, isOpen]);

  if (!isOpen) return null;

  const isWarfare = track === 'warfare-drill' || track === 'warfare-ot';
  const isSponsor = track === 'sponsor';
  const isSessionsSoon = track === 'visitor';
  const isCompetition = isWarfare || track === 'triquest';
  const effectiveParticipantType: ParticipantType = isWarfare ? 'ncc-cadet' : participantType;
  const isNccCadet = effectiveParticipantType === 'ncc-cadet';
  const feeAmount = calculateRegistrationFee(track, effectiveParticipantType);
  const feeLabel = formatFee(feeAmount, track);
  const paymentUrl = PAYMENT_LINKS[track];

  const handleTrackChange = (next: RegistrationTrack) => {
    setTrack(next);
    if (next === 'warfare-drill' || next === 'warfare-ot') {
      setParticipantType('ncc-cadet');
    }
    setSavedRef(null);
    setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSessionsSoon) return;
    setSubmitting(true);
    setErrorMsg(null);

    const referenceId = generateReferenceId(track);
    const trimmedName = fullName.trim();
    const trimmedRegiment = isSponsor
      ? ''
      : isNccCadet
        ? regimentNumber.trim()
        : regimentNumber.trim() || 'N/A';
    const trimmedAltPhone = isSponsor ? '' : alternatePhone.trim();
    const trimmedGender = isSponsor ? '' : gender;
    const trimmedDept = isSponsor ? '' : departmentYear.trim();
    const trimmedWing = isCompetition && isNccCadet ? nccWing : '';
    const trimmedRank = isCompetition && isNccCadet ? nccRank : '';
    const trimmedContingent = track === 'warfare-drill' ? contingentSize.trim() : '';
    const trimmedNotes = notes.trim();
    const paymentStatus = paymentUrl
      ? 'Payment Link Provided'
      : isSponsor
        ? 'Not Applicable'
        : 'Payment Link Pending';
    const nowIso = new Date().toISOString();

    const basePayload = {
      referenceId,
      track,
      fullName: trimmedName,
      email: email.trim(),
      phone: phone.trim(),
      organization: organization.trim(),
      sponsorCategory: isSponsor ? sponsorCategory : '',
      status: 'Pending',
      createdAt: serverTimestamp(),
      createdAtIso: nowIso,
    };

    try {
      try {
        await addDoc(collection(db, 'registrations'), {
          ...basePayload,
          participantType: effectiveParticipantType,
          regimentNumber: trimmedRegiment,
          feeAmount,
          alternatePhone: trimmedAltPhone,
          gender: trimmedGender,
          departmentYear: trimmedDept,
          nccWing: trimmedWing,
          nccRank: trimmedRank,
          contingentSize: trimmedContingent,
          paymentStatus,
          notes: trimmedNotes,
        });
      } catch (primaryErr) {
        const msg = primaryErr instanceof Error ? primaryErr.message.toLowerCase() : '';
        if (msg.includes('permission') || msg.includes('insufficient')) {
          const metaParts = isSponsor
            ? []
            : [
                `Participant: ${isNccCadet ? 'NCC Cadet' : 'Common Person'}`,
                `Regiment No: ${trimmedRegiment || 'N/A'}`,
                `Fee: ${feeLabel}`,
                `AltPhone: ${trimmedAltPhone || '-'}`,
                `Gender: ${trimmedGender || '-'}`,
                `Dept: ${trimmedDept || '-'}`,
                `Wing: ${trimmedWing || '-'}`,
                `Rank: ${trimmedRank || '-'}`,
                `Contingent: ${trimmedContingent || '-'}`,
                `Payment: ${paymentStatus}`,
              ];
          const metaPrefix = metaParts.length ? `[${metaParts.join(' | ')}]` : '';
          const combinedNotes = [metaPrefix, trimmedNotes].filter(Boolean).join(' ').slice(0, 1000);
          await addDoc(collection(db, 'registrations'), {
            ...basePayload,
            notes: combinedNotes,
          });
        } else {
          throw primaryErr;
        }
      }

      setSavedRef({
        referenceId,
        fullName: trimmedName,
        track,
        feeLabel,
        regimentNumber: trimmedRegiment,
      });
      setFullName('');
      setEmail('');
      setPhone('');
      setAlternatePhone('');
      setOrganization('');
      setDepartmentYear('');
      setRegimentNumber('');
      setContingentSize('');
      setNotes('');
      setDeclarationAccepted(false);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `Could not save registration: ${err.message}`
          : 'Could not save registration to Cloud Firestore.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const trackLabel =
    TRACK_LABELS[track as Exclude<RegistrationTrack, 'warfare-fitness'>] || track;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#252525]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dce-modal-title"
    >
      <div className="relative w-full max-w-3xl rounded-3xl bg-[#ffffff] text-[#252525] shadow-2xl border border-[#252525]/15 overflow-hidden max-h-[92vh] flex flex-col">
        <DceAccentStripe heightClass="h-1.5" />

        <div className="px-6 py-4 bg-[#252525] text-[#ffffff] flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#cc332e]">
              Defence Career Expo 2027 · {EVENT_DATES}
            </span>
            <h3 id="dce-modal-title" className="text-xl font-black text-[#ffffff]">
              DCE Registration Desk
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          {/* Event / Competition Selection */}
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#252525]/60 mb-2">
              Select Competition / Event
            </div>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(TRACK_LABELS) as Exclude<RegistrationTrack, 'warfare-fitness'>[]).map(
                (key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleTrackChange(key)}
                    className={`px-3.5 py-2 rounded-full text-xs font-extrabold transition-colors border ${
                      track === key
                        ? 'bg-[#cc332e] text-[#ffffff] border-[#cc332e]'
                        : 'bg-[#ffffff] text-[#252525] border-[#252525]/20 hover:border-[#cc332e]'
                    }`}
                  >
                    {TRACK_LABELS[key]}
                  </button>
                )
              )}
            </div>
          </div>

          {isSessionsSoon ? (
            <div className="rounded-2xl bg-[#252525] text-[#ffffff] p-7 text-center space-y-4 border-2 border-[#cc332e]">
              <Clock className="w-11 h-11 text-[#cc332e] mx-auto" />
              <div className="inline-block px-3 py-1 rounded-full bg-[#cc332e] text-[#ffffff] text-[11px] font-extrabold uppercase tracking-widest">
                Officer Conclave
              </div>
              <h4 className="text-2xl font-black">Will update soon</h4>
              <p className="text-sm text-white/80 max-w-md mx-auto leading-relaxed">
                Officer Conclave registration and schedules for <strong>{EVENT_DATES}</strong> will be updated soon (Free for NCC Cadets · ₹250 for Common Person). Competition registrations are open now:
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => handleTrackChange('warfare-drill')}
                  className="px-4 py-2 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold transition-colors"
                >
                  Warfare: Drill (₹450)
                </button>
                <button
                  type="button"
                  onClick={() => handleTrackChange('warfare-ot')}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-[#ffffff] text-xs font-extrabold transition-colors"
                >
                  Warfare: OT (₹200)
                </button>
                <button
                  type="button"
                  onClick={() => handleTrackChange('triquest')}
                  className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-[#ffffff] text-xs font-extrabold transition-colors"
                >
                  TriQuest (₹500)
                </button>
              </div>
            </div>
          ) : (
            <>
              {!isSponsor && !savedRef && (
                <div className="rounded-2xl bg-[#252525] text-[#ffffff] p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                        Participant Category
                      </div>
                      {isWarfare ? (
                        <div className="text-xs font-bold text-white/90 mt-1 space-y-1">
                          <div>NCC Cadets Only (Regiment Number, Unit, Wing &amp; Rank Required)</div>
                          {track === 'warfare-drill' && (
                            <div className="inline-block px-2.5 py-1 rounded-lg bg-[#cc332e]/25 border border-[#cc332e]/50 text-[#ffffff] text-[11px]">
                              Note: Only 1 person (Contingent Commander) needs to register per contingent.
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="mt-1.5 inline-flex rounded-full bg-white/10 p-1 gap-1">
                          <button
                            type="button"
                            onClick={() => setParticipantType('ncc-cadet')}
                            className={`px-3.5 py-1 rounded-full text-xs font-bold transition-colors ${
                              isNccCadet
                                ? 'bg-[#cc332e] text-[#ffffff]'
                                : 'text-white/75 hover:text-white'
                            }`}
                          >
                            NCC Cadet
                          </button>
                          <button
                            type="button"
                            onClick={() => setParticipantType('common')}
                            className={`px-3.5 py-1 rounded-full text-xs font-bold transition-colors ${
                              !isNccCadet
                                ? 'bg-[#cc332e] text-[#ffffff]'
                                : 'text-white/75 hover:text-white'
                            }`}
                          >
                            Common Person
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="sm:text-right">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                        Registration Fee
                      </div>
                      <div className="text-2xl font-black text-[#cc332e]">{feeLabel}</div>
                    </div>
                  </div>

                  {/* Payment Link Notice */}
                  <div className="pt-2.5 border-t border-white/10 flex items-start gap-2.5 text-xs text-white/80">
                    <CreditCard className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                    {paymentUrl ? (
                      <div>
                        <span className="font-bold text-[#ffffff]">Payment Link Ready: </span>
                        <a
                          href={paymentUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 underline decoration-[#cc332e] text-[#ffffff] font-bold"
                        >
                          <span>Pay {feeLabel} Now</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ) : (
                      <span>
                        <strong className="text-[#ffffff]">Payment Link:</strong> Will be updated soon once received. Submit your registration details below now and the payment link will be shared with you.
                      </span>
                    )}
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="rounded-2xl bg-[#cc332e]/10 border border-[#cc332e]/30 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#cc332e] font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {savedRef ? (
                <div className="rounded-2xl border-2 border-[#252525]/15 bg-[#252525]/[0.03] p-6 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#cc332e] mx-auto" />
                  <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#cc332e]">
                    Reference ID · {savedRef.referenceId}
                  </div>
                  <h4 className="text-xl font-black text-[#252525]">
                    {TRACK_LABELS[savedRef.track as Exclude<RegistrationTrack, 'warfare-fitness'>] ||
                      savedRef.track}{' '}
                    Submitted
                  </h4>
                  <p className="text-sm text-[#252525]/80 max-w-md mx-auto">
                    Thank you, <strong className="text-[#252525]">{savedRef.fullName}</strong>.
                    {savedRef.regimentNumber && savedRef.regimentNumber !== 'N/A' && (
                      <>
                        {' '}
                        Regiment No: <strong className="font-mono">{savedRef.regimentNumber}</strong>.
                      </>
                    )}{' '}
                    Fee: <strong>{savedRef.feeLabel}</strong> (payment link will be shared once live). Status:{' '}
                    <strong>Pending</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 px-6 py-2.5 rounded-full bg-[#252525] hover:bg-[#cc332e] text-[#ffffff] text-xs font-bold transition-colors"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Personal & Contact Details */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#252525] mb-1">
                        {isSponsor
                          ? 'Contact Person Name *'
                          : track === 'warfare-drill'
                            ? 'Contingent Commander Full Name *'
                            : 'Full Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={120}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Karthik Subramanian"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#252525] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        maxLength={160}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@institution.edu"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#252525] mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        minLength={6}
                        maxLength={30}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                      />
                    </div>

                    {!isSponsor && (
                      <>
                        <div>
                          <label className="block text-xs font-bold text-[#252525] mb-1">
                            Alternate / Emergency Contact *
                          </label>
                          <input
                            type="tel"
                            required
                            minLength={6}
                            maxLength={30}
                            value={alternatePhone}
                            onChange={(e) => setAlternatePhone(e.target.value)}
                            placeholder="+91 97XXX XXXXX"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-[#252525] mb-1">
                            Gender *
                          </label>
                          <select
                            required
                            value={gender}
                            onChange={(e) => setGender(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 bg-[#ffffff] text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                          >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Institution & Department */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#252525] mb-1">
                        {isSponsor
                          ? 'Company / Organization Name *'
                          : isWarfare || isNccCadet
                            ? 'NCC Unit / Battalion & College *'
                            : 'College / School / Institution *'}
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={160}
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder={
                          isSponsor
                            ? 'e.g. SSB Coaching Academy / Defence Start-up'
                            : isWarfare || isNccCadet
                              ? 'e.g. 4 TN BN NCC · KCT'
                              : 'e.g. Kumaraguru College of Technology'
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                      />
                    </div>

                    {!isSponsor && (
                      <div>
                        <label className="block text-xs font-bold text-[#252525] mb-1">
                          Degree / Department &amp; Year of Study *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={100}
                          value={departmentYear}
                          onChange={(e) => setDepartmentYear(e.target.value)}
                          placeholder="e.g. B.E. Mechanical · 2nd Year"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                        />
                      </div>
                    )}
                  </div>

                  {/* NCC Regiment Number, Wing & Rank */}
                  {!isSponsor && (
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className={isNccCadet ? '' : 'sm:col-span-3'}>
                        <label className="block text-xs font-bold text-[#252525] mb-1">
                          Regiment Number {isNccCadet ? '*' : '(For NCC Cadets Only — Optional)'}
                        </label>
                        <input
                          type="text"
                          required={isNccCadet}
                          maxLength={60}
                          value={regimentNumber}
                          onChange={(e) => setRegimentNumber(e.target.value)}
                          placeholder={
                            isNccCadet
                              ? 'e.g. TN20SDA123456'
                              : 'Leave blank if Common Person'
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                        />
                      </div>

                      {isNccCadet && (
                        <>
                          <div>
                            <label className="block text-xs font-bold text-[#252525] mb-1">
                              NCC Wing *
                            </label>
                            <select
                              required
                              value={nccWing}
                              onChange={(e) => setNccWing(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 bg-[#ffffff] text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                            >
                              {NCC_WINGS.map((w) => (
                                <option key={w} value={w}>
                                  {w}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-[#252525] mb-1">
                              NCC Rank *
                            </label>
                            <select
                              required
                              value={nccRank}
                              onChange={(e) => setNccRank(e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 bg-[#ffffff] text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                            >
                              {NCC_RANKS.map((r) => (
                                <option key={r} value={r}>
                                  {r}
                                </option>
                              ))}
                            </select>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {/* Contingent Size for Warfare Drill */}
                  {track === 'warfare-drill' && (
                    <div>
                      <label className="block text-xs font-bold text-[#252525] mb-1">
                        Contingent / Squad Size *
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={40}
                        value={contingentSize}
                        onChange={(e) => setContingentSize(e.target.value)}
                        placeholder="e.g. 12 Cadets (1 Commander + 11 Squad)"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                      />
                    </div>
                  )}

                  {isSponsor && (
                    <div className="p-4 rounded-2xl bg-[#252525]/[0.04] border border-[#252525]/15">
                      <label className="block text-xs font-bold text-[#252525] mb-1">
                        Partner / Stall Category
                      </label>
                      <select
                        value={sponsorCategory}
                        onChange={(e) => setSponsorCategory(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-[#252525]/20 bg-[#ffffff] text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                      >
                        <option value="SSB Coaching Institution">SSB Coaching Institution</option>
                        <option value="Defence Start-up">Defence Start-up</option>
                        <option value="Service / Institutional Stall">Service / Institutional Stall</option>
                        <option value="Industry Partner">Industry / Ecosystem Partner</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-[#252525] mb-1">
                      {track === 'warfare-drill'
                        ? 'Contingent Members (Names & Regiment Numbers) *'
                        : 'Additional Competition Details / Notes (Optional)'}
                    </label>
                    <textarea
                      rows={2}
                      required={track === 'warfare-drill'}
                      maxLength={700}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={
                        track === 'warfare-drill'
                          ? 'List squad cadet names & regiment numbers or unit notes'
                          : 'Optional: achievements, SSB attempt history, or special notes'
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                    />
                  </div>

                  {isCompetition && (
                    <label className="flex items-start gap-2.5 rounded-2xl border border-[#252525]/15 bg-[#252525]/[0.02] p-3.5 text-xs text-[#252525]/85 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={declarationAccepted}
                        onChange={(e) => setDeclarationAccepted(e.target.checked)}
                        className="mt-0.5 accent-[#cc332e]"
                      />
                      <span>
                        I confirm that all entered details (including Regiment Number &amp; Unit where applicable) are accurate, I am medically fit to participate in this competition, and I understand the payment link will be shared once updated.
                      </span>
                    </label>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="inline-flex items-center gap-1.5 text-[11px] text-[#252525]/65">
                      <ShieldCheck className="w-4 h-4 text-[#cc332e] shrink-0" />
                      <span>Saved directly to Kumaraguru DCE Cloud Firestore</span>
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#cc332e] hover:bg-[#b52b27] disabled:opacity-60 text-[#ffffff] text-xs font-extrabold transition-colors"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>
                            Submit {trackLabel.split('(')[0].trim()} ({feeLabel})
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
