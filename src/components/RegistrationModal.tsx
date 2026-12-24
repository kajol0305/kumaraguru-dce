import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, User } from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  User as UserIcon,
  X,
} from 'lucide-react';
import {
  calculateRegistrationFee,
  EVENT_DATES,
  formatFee,
  getRanksForWing,
  isPaymentQrUnlocked,
  NCC_WINGS,
  normalizeNccWing,
  normalizeRankForWing,
} from '../data/dceData';
import { auth, db, googleProvider } from '../lib/firebase';
import {
  ParticipantType,
  RegistrationRecord,
  RegistrationTrack,
  UserProfile,
} from '../types/registration';
import { DceAccentStripe } from './BrandMarks';
import { PaymentConfirmationCard } from './PaymentConfirmationCard';
import { buildRegistrationQrPayload, QrPassCard } from './QrPassCard';

interface RegistrationModalProps {
  isOpen: boolean;
  initialTrack: RegistrationTrack;
  initialSponsorCategory?: string;
  onClose: () => void;
  onOpenProfile?: () => void;
}

const TRACK_LABELS: Record<RegistrationTrack, string> = {
  'warfare-drill': 'Warfare: Drill (₹450)',
  'warfare-ot': 'Warfare: OT (₹200)',
  'warfare-fitness': 'Warfare: Fitness Challenge (₹250)',
  triquest: 'TriQuest · Max 50 Entries (₹500)',
  visitor: 'Defence Conclave (₹0–₹500)',
  sponsor: 'Sponsor / Stall Exhibitor',
};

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
  initialSponsorCategory,
  onClose,
  onOpenProfile,
}) => {
  const [authUser, setAuthUser] = useState<User | null>(auth.currentUser);
  const [signingIn, setSigningIn] = useState(false);

  const [track, setTrack] = useState<RegistrationTrack>(initialTrack);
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
  const [nccRank, setNccRank] = useState('Cadet');
  const [contingentSize, setContingentSize] = useState('');
  const [sponsorCategory, setSponsorCategory] = useState(
    initialSponsorCategory || 'Title Sponsor'
  );
  const [notes, setNotes] = useState('');
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedRef, setSavedRef] = useState<{
    docId: string;
    referenceId: string;
    fullName: string;
    track: RegistrationTrack;
    feeAmount: number;
    feeLabel: string;
    paymentStatus: string;
    regimentNumber: string;
    organization: string;
    qrPayload: string;
  } | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setAuthUser(u);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    setTrack(initialTrack);
    if (
      initialTrack === 'warfare-drill' ||
      initialTrack === 'warfare-ot' ||
      initialTrack === 'warfare-fitness'
    ) {
      setParticipantType('ncc-cadet');
    }
    if (initialSponsorCategory) {
      setSponsorCategory(initialSponsorCategory);
    } else {
      setSponsorCategory('Title Sponsor');
    }
    setSavedRef(null);
    setErrorMsg(null);
    setDeclarationAccepted(false);
  }, [initialTrack, initialSponsorCategory, isOpen]);

  // Prefill Google name/email and saved profile fields when signed in
  useEffect(() => {
    if (!authUser || !isOpen) return;
    if (!fullName && authUser.displayName) setFullName(authUser.displayName);
    if (!email && authUser.email) setEmail(authUser.email);

    getDoc(doc(db, 'profiles', authUser.uid))
      .then((snap) => {
        if (snap.exists()) {
          const p = snap.data() as Partial<UserProfile>;
          if (p.phone && !phone) setPhone(p.phone);
          if (p.organization && !organization) setOrganization(p.organization);
          if (p.departmentYear && !departmentYear) setDepartmentYear(p.departmentYear);
          if (p.regimentNumber && !regimentNumber) setRegimentNumber(p.regimentNumber);
          const normWing = normalizeNccWing(p.nccWing);
          setNccWing(normWing);
          setNccRank(normalizeRankForWing(normWing, p.nccRank));
        }
      })
      .catch(() => {
        // Ignore profile prefill lookup errors
      });
  }, [authUser, isOpen]);

  if (!isOpen) return null;

  const isWarfare =
    track === 'warfare-drill' || track === 'warfare-ot' || track === 'warfare-fitness';
  const isSponsor = track === 'sponsor';
  const isConclave = track === 'visitor';
  const isCompetition = isWarfare || track === 'triquest';
  const effectiveParticipantType: ParticipantType = isWarfare
    ? 'ncc-cadet'
    : track === 'triquest' &&
        (participantType === 'working-professional' || participantType === 'school-student')
      ? 'common'
      : participantType;
  const isNccCadet = effectiveParticipantType === 'ncc-cadet';
  const feeAmount = calculateRegistrationFee(track, effectiveParticipantType);
  const feeLabel = formatFee(feeAmount, track);

  const handleTrackChange = (next: RegistrationTrack) => {
    setTrack(next);
    if (
      next === 'warfare-drill' ||
      next === 'warfare-ot' ||
      next === 'warfare-fitness'
    ) {
      setParticipantType('ncc-cadet');
    } else if (
      next === 'triquest' &&
      (participantType === 'working-professional' || participantType === 'school-student')
    ) {
      setParticipantType('common');
    }
    setSavedRef(null);
    setErrorMsg(null);
  };

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    setErrorMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Google Sign-In failed.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) return;
    setSubmitting(true);
    setErrorMsg(null);

    const referenceId = generateReferenceId(track);
    const trimmedName = fullName.trim();
    const trimmedOrg = organization.trim();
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
    const isPaidTrack = !isSponsor && feeAmount > 0;
    const paymentStatus = isSponsor
      ? 'Not Applicable'
      : feeAmount === 0
        ? 'Free Pass (No Fee)'
        : 'Awaiting Payment';
    const nowIso = new Date().toISOString();
    const qrPayload = isPaidTrack
      ? 'PAYMENT_PENDING'
      : buildRegistrationQrPayload({
          referenceId,
          track,
          fullName: trimmedName,
          regimentNumber: trimmedRegiment,
          organization: trimmedOrg,
        });

    const fullPayload = {
      referenceId,
      uid: authUser.uid,
      qrPayload,
      track,
      participantType: effectiveParticipantType,
      regimentNumber: trimmedRegiment,
      feeAmount,
      fullName: trimmedName,
      email: email.trim(),
      phone: phone.trim(),
      alternatePhone: trimmedAltPhone,
      gender: trimmedGender,
      organization: trimmedOrg,
      departmentYear: trimmedDept,
      nccWing: trimmedWing,
      nccRank: trimmedRank,
      contingentSize: trimmedContingent,
      sponsorCategory: isSponsor ? sponsorCategory : '',
      paymentStatus,
      notes: trimmedNotes,
      status: 'Pending' as const,
      createdAt: serverTimestamp(),
      createdAtIso: nowIso,
    };

    try {
      const docRef = await addDoc(collection(db, 'registrations'), fullPayload);

      // Update user profile in Firestore so Profile Dashboard stays synced
      const profilePayload: UserProfile = {
        uid: authUser.uid,
        displayName: (trimmedName || authUser.displayName || '').slice(0, 120),
        email: (email.trim() || authUser.email || '').slice(0, 160),
        photoURL: (authUser.photoURL || '').slice(0, 500),
        phone: phone.trim().slice(0, 30),
        organization: trimmedOrg.slice(0, 160),
        departmentYear: trimmedDept.slice(0, 100),
        participantType: effectiveParticipantType,
        regimentNumber: trimmedRegiment.slice(0, 60),
        nccWing: (trimmedWing || nccWing).slice(0, 40),
        nccRank: (trimmedRank || nccRank).slice(0, 40),
        updatedAtIso: nowIso,
      };
      await setDoc(doc(db, 'profiles', authUser.uid), profilePayload, { merge: true }).catch(
        () => undefined
      );

      // Cache locally per UID for fast offline/backup pass rendering
      const localRecord: RegistrationRecord = {
        ...fullPayload,
        id: docRef.id,
        createdAt: nowIso,
      };
      try {
        const existingRaw = localStorage.getItem(`dce_regs_${authUser.uid}`);
        const existing = existingRaw ? (JSON.parse(existingRaw) as RegistrationRecord[]) : [];
        localStorage.setItem(
          `dce_regs_${authUser.uid}`,
          JSON.stringify([localRecord, ...existing])
        );
        localStorage.setItem(`dce_profile_${authUser.uid}`, JSON.stringify(profilePayload));
      } catch {
        // ignore storage quota issues
      }

      setSavedRef({
        docId: docRef.id,
        referenceId,
        fullName: trimmedName,
        track,
        feeAmount,
        feeLabel,
        paymentStatus,
        regimentNumber: trimmedRegiment,
        organization: trimmedOrg,
        qrPayload,
      });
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

  const trackLabel = TRACK_LABELS[track] || track;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#252525]/85 backdrop-blur-sm"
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
              DCE Registration &amp; Digital Pass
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
          {/* Mandatory Google Sign-In Gate First */}
          {!authUser ? (
            <div className="rounded-2xl bg-[#161616] text-[#ffffff] p-8 text-center space-y-4 border-2 border-[#cc332e]/50">
              <div className="w-12 h-12 rounded-2xl bg-[#cc332e]/20 text-[#cc332e] flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
                  Step 1 Required
                </div>
                <h4 className="text-2xl font-black">Sign In With Google First</h4>
                <p className="text-xs sm:text-sm text-white/75 max-w-md mx-auto leading-relaxed">
                  Sign in with your Google account to unlock registration. Once registered, your unique <strong>Entry QR Code Pass</strong> is generated and saved permanently to your Profile Dashboard.
                </p>
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-[#cc332e]/20 border border-[#cc332e] p-3 text-xs text-[#ffffff]">
                  {errorMsg}
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={signingIn}
                className="btn-shine inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold transition-colors shadow-xl"
              >
                {signingIn ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in with Google...</span>
                  </>
                ) : (
                  <>
                    <UserIcon className="w-4 h-4" />
                    <span>Sign In With Google to Register</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          ) : (
            <>
              {/* Verified Google User Pill */}
              <div className="rounded-2xl bg-[#252525]/[0.05] border border-[#252525]/15 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2.5 min-w-0">
                  {authUser.photoURL ? (
                    <img
                      src={authUser.photoURL}
                      alt={authUser.displayName || 'User'}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full border border-[#cc332e]"
                    />
                  ) : (
                    <UserIcon className="w-5 h-5 text-[#cc332e]" />
                  )}
                  <span className="font-bold truncate">
                    Signed in as {authUser.displayName || authUser.email}
                  </span>
                  <span className="hidden sm:inline text-[#252525]/60 truncate">
                    ({authUser.email})
                  </span>
                </div>
                {onOpenProfile && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenProfile();
                    }}
                    className="font-extrabold text-[#cc332e] hover:underline"
                  >
                    Open Profile &amp; QR Passes →
                  </button>
                )}
              </div>

              {/* Event / Competition Selection */}
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#252525]/60 mb-2">
                  Select Competition / Event
                </div>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(TRACK_LABELS) as RegistrationTrack[]).map((key) => (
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
                  ))}
                </div>
              </div>

              {isConclave && !savedRef && (
                <div className="rounded-2xl bg-[#252525]/[0.04] border border-[#252525]/15 px-4 py-3 flex items-start gap-2.5 text-xs text-[#252525]/85">
                  <Clock className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                  <span>
                    <strong>Defence Conclave &amp; Culturals ({EVENT_DATES}):</strong> Registration is open now for <strong>Working Professionals (₹500)</strong>, <strong>Civilians (₹250)</strong>, <strong>NCC Cadets (Free)</strong>, and <strong>School Students (Feb 11 · Free)</strong>. Speaker lineup will update soon.
                  </span>
                </div>
              )}

              {!isSponsor && !savedRef && (
                <div className="rounded-2xl bg-[#252525] text-[#ffffff] p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                        Participant Category
                      </div>
                      {isWarfare ? (
                        <div className="text-xs font-bold text-white/90 mt-1 space-y-1">
                          <div>
                            NCC Cadets Only (Regiment Number, Unit, Wing &amp; Rank Required)
                          </div>
                          {track === 'warfare-drill' && (
                            <div className="inline-block px-2.5 py-1 rounded-lg bg-[#cc332e]/25 border border-[#cc332e]/50 text-[#ffffff] text-[11px]">
                              Note: Only 1 person (Contingent Commander) needs to register per contingent.
                            </div>
                          )}
                        </div>
                      ) : isConclave ? (
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {(
                            [
                              { id: 'working-professional', label: 'Working Professional (₹500)' },
                              { id: 'common', label: 'Civilian / College (₹250)' },
                              { id: 'ncc-cadet', label: 'NCC Cadet (Free)' },
                              { id: 'school-student', label: 'School Student · Feb 11 (Free)' },
                            ] as const
                          ).map((cat) => (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => setParticipantType(cat.id)}
                              className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                                effectiveParticipantType === cat.id
                                  ? 'bg-[#cc332e] text-[#ffffff]'
                                  : 'bg-white/10 text-white/80 hover:text-white'
                              }`}
                            >
                              {cat.label}
                            </button>
                          ))}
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

                    <div className="sm:text-right shrink-0">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                        Registration Fee
                      </div>
                      <div className="text-2xl font-black text-[#cc332e]">{feeLabel}</div>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-white/10 flex items-start gap-2.5 text-xs text-white/80">
                    <CreditCard className="w-4 h-4 text-[#cc332e] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-[#ffffff]">QR Pass &amp; Fee Payment:</strong>{' '}
                      {feeAmount > 0
                        ? 'Submit your details first, complete fee payment on events.kumaraguru.in, and confirm your Transaction ID to generate your Entry QR Pass.'
                        : 'Submit this registration form to generate your free Entry QR Pass immediately.'}
                    </span>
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
                <div className="space-y-4">
                  {isPaymentQrUnlocked({
                    feeAmount: savedRef.feeAmount,
                    track: savedRef.track,
                    paymentStatus: savedRef.paymentStatus,
                    qrPayload: savedRef.qrPayload,
                  }) ? (
                    <>
                      <div className="rounded-2xl bg-[#252525]/[0.04] border border-[#252525]/15 p-4 flex items-center gap-3">
                        <CheckCircle2 className="w-7 h-7 text-[#cc332e] shrink-0" />
                        <div>
                          <div className="text-sm font-black text-[#252525]">
                            Payment Confirmed &amp; Entry QR Generated
                          </div>
                          <div className="text-xs text-[#252525]/70">
                            Present this QR Pass at check-in. It is saved permanently to your Profile Dashboard.
                          </div>
                        </div>
                      </div>

                      <QrPassCard
                        referenceId={savedRef.referenceId}
                        fullName={savedRef.fullName}
                        track={savedRef.track}
                        trackLabel={TRACK_LABELS[savedRef.track] || savedRef.track}
                        feeLabel={savedRef.feeLabel}
                        regimentNumber={savedRef.regimentNumber}
                        organization={savedRef.organization}
                        paymentStatus={savedRef.paymentStatus}
                        qrPayload={savedRef.qrPayload}
                      />
                    </>
                  ) : (
                    <PaymentConfirmationCard
                      docId={savedRef.docId}
                      uid={authUser.uid}
                      referenceId={savedRef.referenceId}
                      fullName={savedRef.fullName}
                      track={savedRef.track}
                      trackLabel={TRACK_LABELS[savedRef.track] || savedRef.track}
                      feeLabel={savedRef.feeLabel}
                      regimentNumber={savedRef.regimentNumber}
                      organization={savedRef.organization}
                      onConfirmed={(nextPaymentStatus, nextQrPayload) => {
                        setSavedRef((prev) =>
                          prev
                            ? {
                                ...prev,
                                paymentStatus: nextPaymentStatus,
                                qrPayload: nextQrPayload,
                              }
                            : prev
                        );
                      }}
                    />
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        {onOpenProfile && (
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenProfile();
                            }}
                            className="px-6 py-2.5 rounded-full bg-[#252525] hover:bg-[#cc332e] text-[#ffffff] text-xs font-bold transition-colors"
                          >
                            View in Profile Dashboard
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={onClose}
                          className="px-5 py-2.5 rounded-full border border-[#252525]/25 text-xs font-bold text-[#252525]"
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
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

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-[#252525] mb-1">
                            {isSponsor || effectiveParticipantType === 'working-professional'
                              ? 'Company / Organization Name *'
                              : effectiveParticipantType === 'school-student'
                                ? 'School Name *'
                                : isWarfare || isNccCadet
                                  ? 'NCC Unit / Battalion & College *'
                                  : 'College / University / Institution *'}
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
                                : effectiveParticipantType === 'working-professional'
                                  ? 'e.g. L&T Defence / Infosys / DRDO'
                                  : effectiveParticipantType === 'school-student'
                                    ? 'e.g. Kumaraguru Academy / Kendriya Vidyalaya'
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
                              {effectiveParticipantType === 'working-professional'
                                ? 'Designation / Role & Experience *'
                                : effectiveParticipantType === 'school-student'
                                  ? 'Class / Standard (or JD / JW Unit) *'
                                  : 'Degree / Department & Year of Study *'}
                            </label>
                            <input
                              type="text"
                              required
                              maxLength={100}
                              value={departmentYear}
                              onChange={(e) => setDepartmentYear(e.target.value)}
                              placeholder={
                                effectiveParticipantType === 'working-professional'
                                  ? 'e.g. Senior Systems Engineer · 4 Years'
                                  : effectiveParticipantType === 'school-student'
                                    ? 'e.g. Class 11 · School Student'
                                    : 'e.g. B.E. Mechanical · 2nd Year'
                              }
                              className="w-full px-3.5 py-2.5 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                            />
                          </div>
                        )}
                      </div>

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
                                  : 'Leave blank if not an NCC Cadet'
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
                                  onChange={(e) => {
                                    const nextWing = normalizeNccWing(e.target.value);
                                    setNccWing(nextWing);
                                    setNccRank((prev) => normalizeRankForWing(nextWing, prev));
                                  }}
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
                                  {getRanksForWing(nccWing).map((r) => (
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
                            placeholder="e.g. 13 Cadets (12 Cadets + 1 Squad Commander)"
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
                            <option value="Title Sponsor">Title Sponsor</option>
                            <option value="Diamond Sponsor (₹1,00,000)">Diamond Sponsor (₹1,00,000)</option>
                            <option value="Gold Sponsor (₹70,000)">Gold Sponsor (₹70,000)</option>
                            <option value="Silver Sponsor (₹35,000)">Silver Sponsor (₹35,000)</option>
                            <option value="Takeaway Sponsorship">Takeaway Sponsorship</option>
                            <option value="Stall Exhibitor — 1 Day Stall (₹8,000)">Stall Exhibitor — 1 Day Stall (₹8,000)</option>
                            <option value="Stall Exhibitor — 2 Days Stall (₹12,000)">Stall Exhibitor — 2 Days Stall (₹12,000)</option>
                            <option value="Stall Exhibitor — 3 Days Stall (₹15,000)">Stall Exhibitor — 3 Days Stall (₹15,000)</option>
                            <option value="SSB Coaching Institution">SSB Coaching Institution</option>
                            <option value="Defence Start-up">Defence Start-up</option>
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
                            I confirm that all entered details (including Regiment Number &amp; Unit where applicable) are accurate, I have read the competition rules, and I am medically fit to participate.
                          </span>
                        </label>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="inline-flex items-center gap-1.5 text-[11px] text-[#252525]/65">
                          <ShieldCheck className="w-4 h-4 text-[#cc332e] shrink-0" />
                          <span>Linked to your Google Profile &amp; Entry QR</span>
                        </div>
                        <button
                          type="submit"
                          disabled={submitting}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#cc332e] hover:bg-[#b52b27] disabled:opacity-60 text-[#ffffff] text-xs font-extrabold transition-colors"
                        >
                          {submitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>
                                {!isSponsor && feeAmount > 0
                                  ? 'Saving Registration...'
                                  : 'Generating QR...'}
                              </span>
                            </>
                          ) : (
                            <>
                              <span>
                                {!isSponsor && feeAmount > 0
                                  ? `Save & Proceed to Pay (${feeLabel})`
                                  : `Submit ${trackLabel.split('(')[0].trim()} (${feeLabel})`}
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
