import React, { useEffect, useRef, useState } from 'react';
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
  ArrowLeft,
  Check,
  Loader2,
  Lock,
  X,
} from 'lucide-react';
import {
  COMPETITION_GROUPS,
  FOOD_STALL,
  calculateRegistrationFee,
  formatFee,
  getRanksForWing,
  isPaymentQrUnlocked,
  NCC_WINGS,
  normalizeNccWing,
  normalizeRankForWing,
  registerLabel,
  registrationState,
} from '../data/dceData';
import { auth, db, googleProvider } from '../lib/firebase';
import {
  ParticipantType,
  RegistrationRecord,
  RegistrationTrack,
  UserProfile,
} from '../types/registration';
import { DeadlineNote } from './DeadlineNote';
import { DceAccentStripe, DceLogoMark } from './BrandMarks';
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
  'warfare-drill': 'Warfare: Drill',
  'warfare-ot': 'Warfare: Obstacle Training',
  'warfare-fitness': 'Warfare: Fitness Challenge',
  triquest: 'TriQuest',
  quiz: 'Warfare: Quiz',
  visitor: 'Defence Conclave',
  sponsor: 'Sponsor or stall',
};

const TRACK_INFO: Record<RegistrationTrack, { fee: string; note: string }> = {
  triquest: { fee: '₹500', note: 'SSB simulation, 50 entries' },
  'warfare-drill': { fee: '₹450', note: 'Per contingent, max 25 contingents' },
  'warfare-ot': { fee: '₹200', note: 'Obstacle course, 60 cadets' },
  'warfare-fitness': { fee: '₹250', note: 'Challenges given on the spot' },
  quiz: { fee: '₹300', note: 'Per team of 3, 30 teams' },
  visitor: { fee: '', note: 'Officer sessions and culturals' },
  sponsor: { fee: 'Enquiry', note: 'Partner or exhibit' },
};

const TRACK_GROUPS: { title: string; tracks: RegistrationTrack[] }[] = [
  ...COMPETITION_GROUPS.map((g) => ({ title: g.title, tracks: g.tracks })),
  { title: 'Conclave, sponsors and stalls', tracks: ['visitor', 'sponsor'] },
];

const CATEGORY_OPTIONS: { id: ParticipantType; label: string }[] = [
  { id: 'ncc-cadet', label: 'NCC cadet (SD or SW)' },
  { id: 'common', label: 'Student (non-NCC cadet)' },
  { id: 'working-professional', label: 'Civilian' },
  { id: 'school-student', label: 'NCC cadet (JD or JW), Day 3 only' },
];

const PHONE_PATTERN = '[0-9+ \\-]{10,20}';

type Step = 'event' | 'details' | 'review';

function generateReferenceId(track: RegistrationTrack): string {
  const prefixes: Record<RegistrationTrack, string> = {
    triquest: 'TQ',
    quiz: 'QZ',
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
    initialSponsorCategory || 'Diamond Sponsor (₹1,00,000)'
  );
  const [notes, setNotes] = useState('');
  const [teammates, setTeammates] = useState(['', '']);
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [step, setStep] = useState<Step>('event');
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
    // If that event is not open, start on the first one that is
    setTrack(
      registrationState(initialTrack) === 'open'
        ? initialTrack
        : (Object.keys(TRACK_INFO) as RegistrationTrack[]).find((t) => registrationState(t) === 'open') ?? 'sponsor'
    );
    if (
      initialTrack === 'quiz' ||
      initialTrack === 'warfare-drill' ||
      initialTrack === 'warfare-ot' ||
      initialTrack === 'warfare-fitness'
    ) {
      setParticipantType('ncc-cadet');
    }
    if (initialSponsorCategory) {
      setSponsorCategory(initialSponsorCategory);
    } else {
      setSponsorCategory('Diamond Sponsor (₹1,00,000)');
    }
    setSavedRef(null);
    setErrorMsg(null);
    setDeclarationAccepted(false);
    setStep('event');
  }, [initialTrack, initialSponsorCategory, isOpen]);

  // Close on Escape and stop the page behind from scrolling
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [step, savedRef?.docId, savedRef?.paymentStatus]);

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
  const isFoodStall = isSponsor && sponsorCategory === FOOD_STALL.option;
  const isConclave = track === 'visitor';
  const isQuiz = track === 'quiz';
  const isNccOnly = isWarfare || isQuiz;
  const isCompetition = isNccOnly || track === 'triquest';
  const effectiveParticipantType: ParticipantType = isNccOnly
    ? 'ncc-cadet'
    : track === 'triquest' && participantType === 'school-student'
      ? 'common'
      : participantType;
  const isNccCadet = effectiveParticipantType === 'ncc-cadet';
  const feeAmount = calculateRegistrationFee(track, effectiveParticipantType);
  const feeLabel = formatFee(feeAmount, track);

  const handleTrackChange = (next: RegistrationTrack) => {
    setTrack(next);
    if (
      next === 'quiz' ||
      next === 'warfare-drill' ||
      next === 'warfare-ot' ||
      next === 'warfare-fitness'
    ) {
      setParticipantType('ncc-cadet');
    } else if (
      next === 'triquest' &&
      participantType === 'school-student'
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
    if (registrationState(track) !== 'open') {
      setErrorMsg('Registration for this event is closed. There is no on-spot registration.');
      return;
    }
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
    const trimmedContingent = track === 'warfare-drill' ? contingentSize.trim() : isQuiz ? '3' : '';
    const trimmedNotes = [...(isQuiz ? teammates.map((m, i) => `Member ${i + 2}: ${m.trim()}`) : []), notes.trim()]
      .filter(Boolean)
      .join('\n');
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
      setTeammates(['', '']);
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
  const fee = isSponsor ? 'Enquiry' : feeAmount === 0 ? 'Free' : `₹${feeAmount}`;
  const categoryLabel = CATEGORY_OPTIONS.find((c) => c.id === effectiveParticipantType)?.label ?? '';

  const unlocked =
    !!savedRef &&
    isPaymentQrUnlocked({
      feeAmount: savedRef.feeAmount,
      track: savedRef.track,
      paymentStatus: savedRef.paymentStatus,
      qrPayload: savedRef.qrPayload,
    });

  const needsPayment = savedRef ? savedRef.feeAmount > 0 : !isSponsor && feeAmount > 0;
  const stepNames = [
    'Choose event',
    'Your details',
    'Review',
    ...(needsPayment ? ['Payment'] : []),
    isSponsor ? 'Done' : 'Entry pass',
  ];
  const current = savedRef
    ? unlocked
      ? stepNames.length - 1
      : 3
    : { event: 0, details: 1, review: 2 }[step];

  const categories = isNccOnly
    ? []
    : isConclave
      ? CATEGORY_OPTIONS
      : track === 'triquest'
        ? CATEGORY_OPTIONS.slice(0, 3)
        : [];

  const orgLabel = isSponsor
    ? 'Company or organisation'
    : effectiveParticipantType === 'working-professional'
      ? 'Organisation or city'
      : effectiveParticipantType === 'school-student'
        ? 'School'
        : isNccCadet
          ? 'NCC unit and college'
          : 'College or school';
  const deptLabel =
    effectiveParticipantType === 'working-professional'
      ? 'Occupation'
      : effectiveParticipantType === 'school-student'
        ? 'Class and JD / JW unit'
        : 'Department and year';

  const goNext = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStep(step === 'event' ? 'details' : 'review');
  };

  const review: [string, string][] = [
    ['Event', trackLabel],
    ...(isSponsor ? [['Package', sponsorCategory] as [string, string]] : [['Category', categoryLabel] as [string, string]]),
    ['Name', fullName],
    ['Email', email],
    ['Phone', phone],
    ...(!isSponsor ? [['Emergency contact', alternatePhone], ['Gender', gender]] as [string, string][] : []),
    [orgLabel, organization],
    ...(!isSponsor ? [[deptLabel, departmentYear] as [string, string]] : []),
    ...(!isSponsor && regimentNumber ? [['Regiment number', regimentNumber] as [string, string]] : []),
    ...(!isSponsor && isNccCadet && isCompetition ? [['Wing and rank', `${nccWing}, ${nccRank}`] as [string, string]] : []),
    ...(track === 'warfare-drill' ? [['Contingent', contingentSize] as [string, string]] : []),
    ...(isQuiz ? teammates.map((m, i) => [`Member ${i + 2}`, m] as [string, string]) : []),
    ...(notes ? [[track === 'warfare-drill' ? 'Members' : 'Notes', notes] as [string, string]] : []),
  ];

  const openProfile = () => {
    onClose();
    onOpenProfile?.();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dce-modal-title"
    >
      <div className="relative flex h-[100dvh] w-full max-w-5xl overflow-hidden border border-white/10 bg-ink text-white shadow-2xl sm:h-[min(92dvh,760px)] sm:rounded-2xl">
        {/* Side panel: progress and what you are paying for */}
        <aside className="hidden w-72 shrink-0 flex-col border-r border-white/10 bg-black/25 text-white md:flex">
          <div className="flex items-center gap-3 p-6">
            <DceLogoMark className="h-12 w-12" />
            <p className="font-display text-xl font-bold leading-tight">
              DCE 2027
              <span className="block font-sans text-sm font-normal text-white/60">9 to 11 February</span>
            </p>
          </div>

          <ol className="space-y-1 px-6">
            {stepNames.map((name, i) => (
              <li key={name} aria-current={i === current ? 'step' : undefined} className="flex items-center gap-3 py-2">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border-2 text-sm font-bold ${
                    i === current
                      ? 'border-red bg-red'
                      : i < current
                        ? 'border-white bg-white text-ink'
                        : 'border-white/30 text-white/50'
                  }`}
                >
                  {i < current ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span className={i <= current ? 'font-semibold' : 'text-white/50'}>{name}</span>
              </li>
            ))}
          </ol>

          <div className="mt-auto border-t border-white/15 p-6">
            <p className="text-white/70">{savedRef ? TRACK_LABELS[savedRef.track] : trackLabel}</p>
            <p className="font-display text-5xl font-extrabold">
              {savedRef ? (savedRef.track === 'sponsor' ? 'Enquiry' : savedRef.feeAmount ? `₹${savedRef.feeAmount}` : 'Free') : fee}
            </p>
            {!savedRef && !isSponsor && !isNccOnly && <p className="text-sm text-white/60">{categoryLabel}</p>}
          </div>
          <DceAccentStripe heightClass="h-2" />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3 sm:px-8">
            <div className="min-w-0">
              <h2 id="dce-modal-title" className="text-2xl sm:text-3xl">
                {!authUser ? 'Register' : savedRef && unlocked ? (savedRef.track === 'sponsor' ? 'Enquiry received' : 'Your entry pass') : stepNames[current]}
              </h2>
              {authUser && (
                <p className="truncate text-sm text-white/60">
                  Signed in as {authUser.email}
                </p>
              )}
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-white/10">
              <X className="h-6 w-6" />
            </button>
          </header>
          {authUser && (
            <div className="h-1 bg-white/10 md:hidden">
              <div className="h-full bg-red transition-all" style={{ width: `${((current + 1) / stepNames.length) * 100}%` }} />
            </div>
          )}

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
            {errorMsg && (
              <p role="alert" className="notice mb-5 flex gap-2">
                <AlertCircle className="h-5 w-5 shrink-0 text-red" /> {errorMsg}
              </p>
            )}

            {!authUser ? (
              <div className="mx-auto max-w-sm space-y-5 py-10 text-center">
                <Lock className="mx-auto h-10 w-10 text-red" />
                <h3 className="text-3xl">Sign in to register</h3>
                <p className="text-white/70">
                  Your entry pass is saved to your Google account, so you can open it again on any device.
                </p>
                <button type="button" onClick={handleGoogleSignIn} disabled={signingIn} className="btn-red w-full">
                  {signingIn && <Loader2 className="h-5 w-5 animate-spin" />}
                  {signingIn ? 'Signing in…' : 'Continue with Google'}
                </button>
              </div>
            ) : savedRef ? (
              <div className="mx-auto max-w-xl space-y-5">
                {unlocked && savedRef.track === 'sponsor' ? (
                  <div className="space-y-2 py-6 text-center">
                    <h3 className="text-3xl">Thank you, {savedRef.fullName}</h3>
                    <p>Your reference is <strong>{savedRef.referenceId}</strong>. The sponsorship lead will contact you.</p>
                  </div>
                ) : unlocked ? (
                  <QrPassCard
                    referenceId={savedRef.referenceId}
                    fullName={savedRef.fullName}
                    track={savedRef.track}
                    trackLabel={TRACK_LABELS[savedRef.track]}
                    feeLabel={savedRef.feeAmount ? savedRef.feeLabel : 'Free entry'}
                    regimentNumber={savedRef.regimentNumber}
                    organization={savedRef.organization}
                    paymentStatus={savedRef.feeAmount ? savedRef.paymentStatus : undefined}
                    qrPayload={savedRef.qrPayload}
                  />
                ) : (
                  <PaymentConfirmationCard
                    docId={savedRef.docId}
                    uid={authUser.uid}
                    referenceId={savedRef.referenceId}
                    fullName={savedRef.fullName}
                    track={savedRef.track}
                    trackLabel={TRACK_LABELS[savedRef.track]}
                    feeLabel={savedRef.feeLabel}
                    regimentNumber={savedRef.regimentNumber}
                    organization={savedRef.organization}
                    onConfirmed={(nextPaymentStatus, nextQrPayload) =>
                      setSavedRef((prev) =>
                        prev ? { ...prev, paymentStatus: nextPaymentStatus, qrPayload: nextQrPayload } : prev
                      )
                    }
                  />
                )}
              </div>
            ) : step === 'event' ? (
              <form id="reg-step" onSubmit={goNext} className="space-y-7">
                <fieldset>
                  <legend className="label">What are you registering for?</legend>
                  <div className="space-y-5">
                  {TRACK_GROUPS.map((group) => (
                  <div key={group.title} role="group" aria-label={group.title}>
                  <p className="mb-2 font-display text-xl font-bold text-red">{group.title}</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {group.tracks.map((key) => {
                      const closed = registrationState(key) !== 'open';
                      return (
                      <label
                        key={key}
                        className={`flex items-start justify-between gap-3 rounded-2xl border-2 bg-white/[0.03] p-4 focus-within:ring-2 focus-within:ring-red ${
                          closed
                            ? 'cursor-not-allowed border-dashed border-white/15'
                            : track === key
                              ? 'cursor-pointer border-red bg-red/10'
                              : 'cursor-pointer border-white/15 hover:border-white/50'
                        }`}
                      >
                        <input type="radio" name="track" className="sr-only" disabled={closed} checked={track === key} onChange={() => handleTrackChange(key)} />
                        <span>
                          <span className="block font-semibold leading-tight">{TRACK_LABELS[key].replace('Warfare: ', '')}</span>
                          <span className="block text-sm text-white/60">{TRACK_INFO[key].note}</span>
                        </span>
                        <span className="shrink-0 font-display text-xl font-bold text-red">{registerLabel(key, TRACK_INFO[key].fee)}</span>
                      </label>
                      );
                    })}
                  </div>
                  </div>
                  ))}
                  </div>
                </fieldset>

                {categories.length > 0 && (
                  <fieldset>
                    <legend className="label">You are a</legend>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((c) => (
                        <label
                          key={c.id}
                          className={`cursor-pointer rounded-full border-2 px-4 py-2 font-semibold focus-within:ring-2 focus-within:ring-red ${
                            effectiveParticipantType === c.id ? 'border-red bg-red text-white' : 'border-white/15 hover:border-white/50'
                          }`}
                        >
                          <input type="radio" name="category" className="sr-only" checked={effectiveParticipantType === c.id} onChange={() => setParticipantType(c.id)} />
                          {c.label}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                )}

                <DeadlineNote track={track} className="text-white/80" />

                {isNccOnly && (
                  <p className="notice">
                    For NCC cadets only. Keep your regiment number ready.
                    {track === 'warfare-drill' && ' The contingent commander registers once for the whole team.'}
                    {isQuiz && ' One member registers for the whole team of 3. SD and SW cadets can be in the same team, and each college unit can enter at most 2 teams.'}
                  </p>
                )}
              </form>
            ) : step === 'details' ? (
              <form id="reg-step" onSubmit={goNext} className="space-y-8">
                <fieldset className="grid gap-4 sm:grid-cols-2">
                  <legend className="mb-3 font-display text-2xl font-bold">
                    {isSponsor ? 'Contact person' : track === 'warfare-drill' ? 'Contingent commander' : isQuiz ? 'Team member 1 (contact person)' : 'About you'}
                  </legend>
                  <label>
                    <span className="label">Full name</span>
                    <input className="field" required maxLength={120} autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                  </label>
                  <label>
                    <span className="label">Email</span>
                    <input className="field" type="email" required maxLength={160} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </label>
                  <label>
                    <span className="label">Phone / WhatsApp</span>
                    <input className="field" type="tel" required maxLength={20} pattern={PHONE_PATTERN} title="Enter at least 10 digits" autoComplete="tel" placeholder="10-digit mobile number" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </label>
                  {!isSponsor && (
                    <>
                      <label>
                        <span className="label">Emergency contact</span>
                        <input className="field" type="tel" required maxLength={20} pattern={PHONE_PATTERN} title="Enter at least 10 digits" placeholder="Parent or guardian" value={alternatePhone} onChange={(e) => setAlternatePhone(e.target.value)} />
                      </label>
                      <label>
                        <span className="label">Gender</span>
                        <select className="field" value={gender} onChange={(e) => setGender(e.target.value)}>
                          <option>Male</option>
                          <option>Female</option>
                          <option>Other</option>
                        </select>
                      </label>
                    </>
                  )}
                </fieldset>

                <fieldset className="grid gap-4 sm:grid-cols-2">
                  <legend className="mb-3 font-display text-2xl font-bold">{isSponsor ? 'Organisation' : 'Where you are from'}</legend>
                  <label>
                    <span className="label">{orgLabel}</span>
                    <input className="field" required maxLength={160} value={organization} onChange={(e) => setOrganization(e.target.value)} placeholder={isNccCadet && !isSponsor ? '4 TN BN NCC, KCT' : ''} />
                  </label>
                  {isSponsor ? (
                    <label>
                      <span className="label">Package</span>
                      <select className="field" value={sponsorCategory} onChange={(e) => setSponsorCategory(e.target.value)}>
                        {[
                          'Diamond Sponsor (₹1,00,000)',
                          'Gold Sponsor (₹70,000)',
                          'Silver Sponsor (₹35,000)',
                          'Takeaway Sponsorship',
                          'Stall Exhibitor — 1 Day Stall (₹8,000)',
                          'Stall Exhibitor — 2 Days Stall (₹12,000)',
                          'Stall Exhibitor — 3 Days Stall (₹15,000)',
                          FOOD_STALL.option,
                          'SSB Coaching Institution',
                          'Defence Start-up',
                        ].map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    </label>
                  ) : (
                    <label>
                      <span className="label">{deptLabel}</span>
                      <input className="field" required maxLength={100} value={departmentYear} onChange={(e) => setDepartmentYear(e.target.value)} />
                    </label>
                  )}
                </fieldset>

                {!isSponsor && isNccCadet && (
                  <fieldset className="grid gap-4 sm:grid-cols-3">
                    <legend className="mb-3 font-display text-2xl font-bold">NCC details</legend>
                    <label>
                      <span className="label">Regiment number</span>
                      <input className="field" required maxLength={60} autoCapitalize="characters" placeholder="TN20SDA123456" value={regimentNumber} onChange={(e) => setRegimentNumber(e.target.value)} />
                    </label>
                    <label>
                      <span className="label">Wing</span>
                      <select
                        className="field"
                        value={nccWing}
                        onChange={(e) => {
                          const nextWing = normalizeNccWing(e.target.value);
                          setNccWing(nextWing);
                          setNccRank((prev) => normalizeRankForWing(nextWing, prev));
                        }}
                      >
                        {NCC_WINGS.map((w) => (
                          <option key={w}>{w}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <span className="label">Rank</span>
                      <select className="field" value={nccRank} onChange={(e) => setNccRank(e.target.value)}>
                        {getRanksForWing(nccWing).map((r) => (
                          <option key={r}>{r}</option>
                        ))}
                      </select>
                    </label>
                  </fieldset>
                )}

                {track === 'warfare-drill' && (
                  <label className="block">
                    <span className="label">Team strength</span>
                    <select className="field" required value={contingentSize} onChange={(e) => setContingentSize(e.target.value)}>
                      <option value="">Choose one</option>
                      <option value="9 + 1">9 cadets + 1 squad commander</option>
                      <option value="12 + 1">12 cadets + 1 squad commander</option>
                    </select>
                  </label>
                )}

                {isQuiz && (
                  <fieldset className="grid gap-4 sm:grid-cols-2">
                    <legend className="mb-3 font-display text-2xl font-bold">Other team members</legend>
                    {teammates.map((m, i) => (
                      <label key={i}>
                        <span className="label">Member {i + 2}: name, SD / SW and regiment number</span>
                        <input className="field" required maxLength={120} placeholder="Priya R, SW, TN20SWA123456" value={m} onChange={(e) => setTeammates((prev) => prev.map((v, j) => (j === i ? e.target.value : v)))} />
                      </label>
                    ))}
                  </fieldset>
                )}

                <label className="block">
                  <span className="label">
                    {track === 'warfare-drill' ? 'Cadet names and regiment numbers' : isFoodStall ? 'Which days, and what food will you sell?' : 'Anything we should know? (optional)'}
                  </span>
                  <textarea className="field" rows={track === 'warfare-drill' ? 6 : 2} required={track === 'warfare-drill' || isFoodStall} maxLength={700} placeholder={track === 'warfare-drill' ? 'One cadet per line' : ''} value={notes} onChange={(e) => setNotes(e.target.value)} />
                </label>
              </form>
            ) : (
              <form id="reg-step" onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-5">
                <dl className="divide-y divide-white/10 border-y border-white/10 text-white">
                  {review.map(([term, value]) => (
                    <div key={term} className="grid gap-1 py-2.5 sm:grid-cols-3">
                      <dt className="text-white/60">{term}</dt>
                      <dd className="whitespace-pre-line break-words font-semibold sm:col-span-2">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="flex items-center justify-between rounded-xl border border-red/40 bg-red/10 px-4 py-3 text-white">
                  <span>{isSponsor ? 'Registration type' : 'Fee to pay'}</span>
                  <span className="font-display text-3xl font-extrabold">{fee}</span>
                </div>
                {isCompetition && (
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input type="checkbox" required checked={declarationAccepted} onChange={(e) => setDeclarationAccepted(e.target.checked)} className="mt-1 h-4 w-4 accent-red" />
                    <span>These details are correct and I will follow the competition rules and safety instructions.</span>
                  </label>
                )}
              </form>
            )}
          </div>

          {authUser && (
            <footer className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3 sm:px-8">
              {savedRef ? (
                <>
                  {onOpenProfile ? (
                    <button type="button" onClick={openProfile} className="btn-line btn-sm">My passes</button>
                  ) : <span />}
                  <button type="button" onClick={onClose} className="btn-ink btn-sm">
                    {unlocked ? 'Done' : 'Pay later'}
                  </button>
                </>
              ) : (
                <>
                  {step === 'event' ? (
                    <span className="font-display text-2xl font-bold md:invisible">{fee}</span>
                  ) : (
                    <button type="button" onClick={() => setStep(step === 'review' ? 'details' : 'event')} className="btn-line">
                      <ArrowLeft className="h-4 w-4" /> Back
                    </button>
                  )}
                  <button type="submit" form="reg-step" disabled={submitting} className="btn-red">
                    {submitting && <Loader2 className="h-5 w-5 animate-spin" />}
                    {step !== 'review'
                      ? 'Continue'
                      : submitting
                        ? 'Saving…'
                        : isSponsor
                          ? 'Send enquiry'
                          : feeAmount > 0
                            ? 'Continue to payment'
                            : 'Get my entry pass'}
                  </button>
                </>
              )}
            </footer>
          )}
        </div>
      </div>
    </div>
  );
};
