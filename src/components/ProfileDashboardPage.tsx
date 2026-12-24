import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query as fsQuery,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  LogOut,
  Plus,
  QrCode,
  RefreshCw,
  Save,
  ShieldCheck,
  User as UserIcon,
} from 'lucide-react';
import {
  calculateRegistrationFee,
  DceRoute,
  EVENT_DATES,
  formatFee,
  formatParticipantTypeLabel,
  getRanksForWing,
  isPaymentQrUnlocked,
  NCC_WINGS,
  normalizeNccWing,
  normalizeParticipantType,
  normalizeRankForWing,
} from '../data/dceData';
import { auth, db, googleProvider } from '../lib/firebase';
import {
  ParticipantType,
  RegistrationRecord,
  RegistrationStatus,
  RegistrationTrack,
  UserProfile,
} from '../types/registration';
import { PaymentConfirmationCard } from './PaymentConfirmationCard';
import { QrPassCard } from './QrPassCard';

interface ProfileDashboardPageProps {
  onNavigate: (route: DceRoute) => void;
  onOpenModal: (track?: RegistrationTrack) => void;
}

const TRACK_LABELS: Record<RegistrationTrack, string> = {
  'warfare-drill': 'Warfare: Drill (₹450)',
  'warfare-ot': 'Warfare: OT (₹200)',
  'warfare-fitness': 'Warfare: Fitness Challenge (₹250)',
  triquest: 'TriQuest · Max 50 Entries (₹500)',
  visitor: 'Defence Conclave',
  sponsor: 'Sponsor / Stall Exhibitor',
};

export const ProfileDashboardPage: React.FC<ProfileDashboardPageProps> = ({
  onNavigate,
  onOpenModal,
}) => {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [authLoading, setAuthLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileSavedMsg, setProfileSavedMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>([]);

  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [departmentYear, setDepartmentYear] = useState('');
  const [participantType, setParticipantType] = useState<ParticipantType>('ncc-cadet');
  const [regimentNumber, setRegimentNumber] = useState('');
  const [nccWing, setNccWing] = useState('Army Wing');
  const [nccRank, setNccRank] = useState('Cadet');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setErrorMsg(null);
    });
    return () => unsub();
  }, []);

  const loadDashboardData = useCallback(async (currentUser: User) => {
    setLoadingData(true);
    setErrorMsg(null);

    try {
      // Load saved user profile
      const profileRef = doc(db, 'profiles', currentUser.uid);
      const profileSnap = await getDoc(profileRef);
      if (profileSnap.exists()) {
        const p = profileSnap.data() as Partial<UserProfile>;
        const normWing = normalizeNccWing(p.nccWing);
        setPhone(p.phone || '');
        setOrganization(p.organization || '');
        setDepartmentYear(p.departmentYear || '');
        setParticipantType(normalizeParticipantType(p.participantType));
        setRegimentNumber(p.regimentNumber || '');
        setNccWing(normWing);
        setNccRank(normalizeRankForWing(normWing, p.nccRank));
      } else {
        const localProfileRaw = localStorage.getItem(`dce_profile_${currentUser.uid}`);
        if (localProfileRaw) {
          const p = JSON.parse(localProfileRaw) as Partial<UserProfile>;
          const normWing = normalizeNccWing(p.nccWing);
          setPhone(p.phone || '');
          setOrganization(p.organization || '');
          setDepartmentYear(p.departmentYear || '');
          setParticipantType(normalizeParticipantType(p.participantType));
          setRegimentNumber(p.regimentNumber || '');
          setNccWing(normWing);
          setNccRank(normalizeRankForWing(normWing, p.nccRank));
        }
      }

      // Load user's stored registrations + QR passes
      const q = fsQuery(
        collection(db, 'registrations'),
        where('uid', '==', currentUser.uid),
        orderBy('createdAt', 'desc')
      );
      const snap = await getDocs(q);
      const remoteRegs: RegistrationRecord[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        const track = (data.track as RegistrationTrack) || 'triquest';
        const pType: ParticipantType = normalizeParticipantType(data.participantType);
        return {
          id: d.id,
          uid: String(data.uid || currentUser.uid),
          qrPayload: String(data.qrPayload || ''),
          referenceId: String(data.referenceId || d.id),
          track,
          participantType: pType,
          regimentNumber: String(data.regimentNumber || 'N/A'),
          feeAmount:
            typeof data.feeAmount === 'number'
              ? data.feeAmount
              : calculateRegistrationFee(track, pType),
          fullName: String(data.fullName || currentUser.displayName || ''),
          email: String(data.email || currentUser.email || ''),
          phone: String(data.phone || ''),
          alternatePhone: String(data.alternatePhone || ''),
          gender: String(data.gender || ''),
          organization: String(data.organization || ''),
          departmentYear: String(data.departmentYear || ''),
          nccWing: String(data.nccWing || ''),
          nccRank: String(data.nccRank || ''),
          contingentSize: String(data.contingentSize || ''),
          sponsorCategory: String(data.sponsorCategory || ''),
          notes: String(data.notes || ''),
          paymentStatus: String(data.paymentStatus || 'Pending'),
          status: (data.status as RegistrationStatus) || 'Pending',
          createdAt: String(data.createdAtIso || ''),
        };
      });
      setRegistrations(remoteRegs);
    } catch (err) {
      // Fallback to user's locally stored session passes if index/API is not yet ready
      const localRegsRaw = localStorage.getItem(`dce_regs_${currentUser.uid}`);
      if (localRegsRaw) {
        try {
          setRegistrations(JSON.parse(localRegsRaw) as RegistrationRecord[]);
        } catch {
          // ignore parse error
        }
      }
      const msg = err instanceof Error ? err.message : 'Unable to sync profile from cloud.';
      if (!msg.toLowerCase().includes('index')) {
        setErrorMsg(msg);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadDashboardData(user);
    } else {
      setRegistrations([]);
    }
  }, [user, loadDashboardData]);

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setErrorMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Google Sign-In failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    setProfileSavedMsg(null);
    setErrorMsg(null);

    const payload: UserProfile = {
      uid: user.uid,
      displayName: (user.displayName || '').slice(0, 120),
      email: user.email || '',
      photoURL: (user.photoURL || '').slice(0, 500),
      phone: phone.trim().slice(0, 30),
      organization: organization.trim().slice(0, 160),
      departmentYear: departmentYear.trim().slice(0, 100),
      participantType,
      regimentNumber: regimentNumber.trim().slice(0, 60),
      nccWing,
      nccRank,
      updatedAtIso: new Date().toISOString(),
    };

    try {
      localStorage.setItem(`dce_profile_${user.uid}`, JSON.stringify(payload));
      await setDoc(doc(db, 'profiles', user.uid), payload, { merge: true });
      setProfileSavedMsg('Profile information saved to your account.');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Could not save profile to Cloud Firestore.'
      );
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="animate-page-enter bg-[#161616] text-[#ffffff] min-h-screen w-full overflow-x-clip pt-20 sm:pt-24 pb-24 lg:pb-16">
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-20 space-y-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#cc332e] border border-white/20 text-xs font-bold text-[#ffffff] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Front Page</span>
          </button>

          {user && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => loadDashboardData(user)}
                disabled={loadingData}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                <span>Refresh Passes</span>
              </button>
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 hover:border-[#cc332e] text-xs font-bold transition-colors"
              >
                <LogOut className="w-3.5 h-3.5 text-[#cc332e]" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>

        {!user ? (
          <div className="rounded-3xl bg-[#ffffff] text-[#252525] p-10 text-center max-w-lg mx-auto space-y-5 shadow-2xl border-2 border-[#cc332e]/20">
            <div className="w-14 h-14 rounded-2xl bg-[#cc332e]/10 text-[#cc332e] flex items-center justify-center mx-auto">
              <UserIcon className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
                Kumaraguru DCE 2027 · {EVENT_DATES}
              </div>
              <h1 className="text-3xl font-black">Profile Dashboard</h1>
              <p className="text-sm text-[#252525]/75 leading-relaxed">
                Sign in with Google to view your stored Digital Registration QR Passes, download entry passes, and manage your cadet or participant profile.
              </p>
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-[#cc332e]/10 border border-[#cc332e]/30 p-3 text-xs text-[#cc332e] font-semibold">
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={authLoading}
              className="btn-shine inline-flex items-center justify-center gap-2.5 w-full py-3.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-sm font-extrabold transition-colors shadow-lg"
            >
              {authLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <QrCode className="w-4 h-4" />
                  <span>Continue with Google</span>
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 5 cols: Google User & Saved Info */}
            <div className="lg:col-span-5 min-w-0 w-full rounded-3xl bg-[#ffffff] text-[#252525] p-5 sm:p-7 shadow-2xl space-y-5">
              <div className="flex items-center gap-4 pb-5 border-b border-[#252525]/10">
                {user.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || 'Profile'}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-2xl border-2 border-[#cc332e] object-cover"
                  />
                ) : (
                  <div className="w-14 h-14 rounded-2xl bg-[#252525] text-[#ffffff] flex items-center justify-center text-xl font-black">
                    {(user.displayName || user.email || 'U').charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#cc332e]/10 text-[#cc332e] text-[10px] font-extrabold uppercase">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Google Verified</span>
                  </span>
                  <h1 className="text-xl font-black truncate mt-0.5">
                    {user.displayName || 'DCE Participant'}
                  </h1>
                  <p className="text-xs text-[#252525]/65 truncate">{user.email}</p>
                </div>
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-[#cc332e]/10 border border-[#cc332e]/30 p-3 flex items-start gap-2 text-xs text-[#cc332e] font-semibold">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {profileSavedMsg && (
                <div className="rounded-xl bg-[#252525] text-[#ffffff] p-3 flex items-center gap-2 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4 text-[#cc332e] shrink-0" />
                  <span>{profileSavedMsg}</span>
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-3.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#252525]/60">
                  Participant / Cadet Profile Info
                </div>

                <div className="flex flex-wrap rounded-2xl bg-[#252525]/10 p-1 gap-1">
                  {(
                    [
                      'ncc-cadet',
                      'common',
                      'working-professional',
                      'school-student',
                    ] as ParticipantType[]
                  ).map((pType) => (
                    <button
                      key={pType}
                      type="button"
                      onClick={() => setParticipantType(pType)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                        participantType === pType
                          ? 'bg-[#cc332e] text-[#ffffff]'
                          : 'text-[#252525]/70'
                      }`}
                    >
                      {formatParticipantTypeLabel(pType)}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">
                    {participantType === 'ncc-cadet'
                      ? 'NCC Unit / Battalion & College'
                      : 'College / School / Organization'}
                  </label>
                  <input
                    type="text"
                    maxLength={160}
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. 4 TN BN NCC · Kumaraguru"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">Department &amp; Year</label>
                  <input
                    type="text"
                    maxLength={100}
                    value={departmentYear}
                    onChange={(e) => setDepartmentYear(e.target.value)}
                    placeholder="e.g. B.E. CSE · 3rd Year"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                  />
                </div>

                {participantType === 'ncc-cadet' && (
                  <>
                    <div>
                      <label className="block text-xs font-bold mb-1">Regiment Number</label>
                      <input
                        type="text"
                        maxLength={60}
                        value={regimentNumber}
                        onChange={(e) => setRegimentNumber(e.target.value)}
                        placeholder="e.g. TN20SDA123456"
                        className="w-full px-3.5 py-2 rounded-xl border border-[#252525]/20 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold mb-1">NCC Wing</label>
                        <select
                          value={nccWing}
                          onChange={(e) => {
                            const nextWing = normalizeNccWing(e.target.value);
                            setNccWing(nextWing);
                            setNccRank((prev) => normalizeRankForWing(nextWing, prev));
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-[#252525]/20 bg-[#ffffff] text-sm"
                        >
                          {NCC_WINGS.map((w) => (
                            <option key={w} value={w}>
                              {w}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold mb-1">NCC Rank</label>
                        <select
                          value={nccRank}
                          onChange={(e) => setNccRank(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-[#252525]/20 bg-[#ffffff] text-sm"
                        >
                          {getRanksForWing(nccWing).map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  disabled={savingProfile}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#252525] hover:bg-[#cc332e] text-[#ffffff] text-xs font-extrabold uppercase tracking-wider transition-colors"
                >
                  {savingProfile ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Profile...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 text-[#cc332e]" />
                      <span>Save Profile Info</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right 7 cols: Stored Registration QR Passes */}
            <div className="lg:col-span-7 min-w-0 w-full space-y-5">
              <div className="rounded-3xl bg-[#222222] border border-white/15 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
                    Stored Entry Credentials
                  </div>
                  <h2 className="text-2xl font-black">
                    My Registration QR Passes ({registrations.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal('triquest')}
                  className="btn-shine inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>New Registration</span>
                </button>
              </div>

              {loadingData ? (
                <div className="rounded-3xl bg-[#222222] border border-white/15 p-12 text-center space-y-3">
                  <Loader2 className="w-8 h-8 animate-spin text-[#cc332e] mx-auto" />
                  <p className="text-xs text-white/70">Loading your stored QR passes...</p>
                </div>
              ) : registrations.length === 0 ? (
                <div className="rounded-3xl bg-[#222222] border border-white/15 p-10 text-center space-y-4">
                  <QrCode className="w-12 h-12 text-[#cc332e] mx-auto" />
                  <h3 className="text-xl font-black">No Registrations Stored Yet</h3>
                  <p className="text-sm text-white/70 max-w-md mx-auto">
                    Register for Warfare, TriQuest, or a Sponsorship/Stall to automatically generate and store your unique DCE 2027 entry QR Pass here.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenModal('triquest')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#cc332e] hover:bg-[#b52b27] text-[#ffffff] text-xs font-extrabold"
                  >
                    <span>Register Now</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {registrations.map((reg) => {
                    if (reg.status === 'Rejected') {
                      return (
                        <div
                          key={reg.id}
                          className="rounded-2xl bg-[#222222] border border-[#cc332e]/60 p-5 space-y-1.5"
                        >
                          <div className="text-xs font-mono font-bold text-[#cc332e]">
                            {reg.referenceId}
                          </div>
                          <div className="text-base font-black text-white">
                            {TRACK_LABELS[reg.track] || reg.track} — Rejected
                          </div>
                          <p className="text-xs text-white/70">
                            This registration or payment verification was declined by the organising team. QR Pass is unavailable.
                          </p>
                        </div>
                      );
                    }

                    const unlocked = isPaymentQrUnlocked({
                      feeAmount: reg.feeAmount,
                      track: reg.track,
                      paymentStatus: reg.paymentStatus,
                      status: reg.status,
                      qrPayload: reg.qrPayload,
                    });

                    if (!unlocked) {
                      return (
                        <PaymentConfirmationCard
                          key={reg.id}
                          docId={reg.id}
                          uid={user.uid}
                          referenceId={reg.referenceId}
                          fullName={reg.fullName}
                          track={reg.track}
                          trackLabel={TRACK_LABELS[reg.track] || reg.track}
                          feeLabel={formatFee(reg.feeAmount, reg.track)}
                          regimentNumber={reg.regimentNumber}
                          organization={reg.organization}
                          onConfirmed={(nextPaymentStatus, nextQrPayload) => {
                            setRegistrations((prev) =>
                              prev.map((item) =>
                                item.id === reg.id
                                  ? {
                                      ...item,
                                      paymentStatus: nextPaymentStatus,
                                      qrPayload: nextQrPayload,
                                    }
                                  : item
                              )
                            );
                          }}
                        />
                      );
                    }

                    return (
                      <QrPassCard
                        key={reg.id}
                        referenceId={reg.referenceId}
                        fullName={reg.fullName}
                        track={reg.track}
                        trackLabel={TRACK_LABELS[reg.track] || reg.track}
                        feeLabel={formatFee(reg.feeAmount, reg.track)}
                        regimentNumber={reg.regimentNumber}
                        organization={reg.organization}
                        paymentStatus={reg.paymentStatus}
                        status={reg.status}
                        qrPayload={reg.qrPayload}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
