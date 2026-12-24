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
  Loader2,
  LogOut,
  Plus,
  QrCode,
  RefreshCw,
} from 'lucide-react';
import {
  calculateRegistrationFee,
  DceRoute,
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
  'warfare-drill': 'Warfare: Drill',
  'warfare-ot': 'Warfare: Obstacle Training',
  'warfare-fitness': 'Warfare: Fitness Challenge',
  triquest: 'TriQuest',
  quiz: 'Quiz Competition',
  visitor: 'Defence Conclave',
  sponsor: 'Sponsor or stall',
};

export const ProfileDashboardPage: React.FC<ProfileDashboardPageProps> = ({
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
    <>
      <header className="band grid-bg">
        <div className="wrap flex flex-wrap items-end justify-between gap-4 py-10">
          <div className="min-w-0">
            <h1 className="h-page">My passes</h1>
            {user && <p className="mt-2 break-all text-white/70">{user.displayName} ({user.email})</p>}
          </div>
          {user && (
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => loadDashboardData(user)} disabled={loadingData} className="btn-line-light btn-sm">
                <RefreshCw className={`h-4 w-4 ${loadingData ? 'animate-spin' : ''}`} /> Refresh
              </button>
              <button type="button" onClick={() => signOut(auth)} className="btn-line-light btn-sm">
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          )}
        </div>
        <div className="h-2 bg-red" />
      </header>

      <div className="wrap py-10">
        {errorMsg && (
          <p role="alert" className="notice mb-6 flex gap-2">
            <AlertCircle className="h-5 w-5 shrink-0 text-red" /> {errorMsg}
          </p>
        )}

        {!user ? (
          <div className="panel mx-auto max-w-md space-y-4 p-8 text-center">
            <QrCode className="mx-auto h-10 w-10 text-red" />
            <h2 className="text-3xl">Sign in to see your passes</h2>
            <p className="text-white/70">Use the same Google account you registered with.</p>
            <button type="button" onClick={handleGoogleSignIn} disabled={authLoading} className="btn-red w-full">
              {authLoading && <Loader2 className="h-5 w-5 animate-spin" />}
              {authLoading ? 'Signing in…' : 'Continue with Google'}
            </button>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12">
            <section className="min-w-0 space-y-6 lg:col-span-7">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-3xl">Registrations ({registrations.length})</h2>
                <button type="button" onClick={() => onOpenModal('triquest')} className="btn-red btn-sm">
                  <Plus className="h-4 w-4" /> Register
                </button>
              </div>

              {loadingData ? (
                <p className="flex items-center gap-2 py-10 text-white/60">
                  <Loader2 className="h-5 w-5 animate-spin text-red" /> Loading your passes…
                </p>
              ) : registrations.length === 0 ? (
                <div className="rounded-2xl border-2 border-dashed border-white/20 p-10 text-center">
                  <p className="text-lg font-semibold">No registrations yet</p>
                  <p className="text-white/60">Register for an event and your entry pass appears here.</p>
                </div>
              ) : (
                registrations.map((reg) => {
                  if (reg.status === 'Rejected') {
                    return (
                      <div key={reg.id} className="notice">
                        <p className="font-semibold">
                          {TRACK_LABELS[reg.track]}, {reg.referenceId}: rejected
                        </p>
                        <p>The organising team declined this registration or payment. Call the event lead for help.</p>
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
                        onConfirmed={(nextPaymentStatus, nextQrPayload) =>
                          setRegistrations((prev) =>
                            prev.map((item) =>
                              item.id === reg.id
                                ? { ...item, paymentStatus: nextPaymentStatus, qrPayload: nextQrPayload }
                                : item
                            )
                          )
                        }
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
                      feeLabel={reg.feeAmount ? formatFee(reg.feeAmount, reg.track) : 'Free entry'}
                      regimentNumber={reg.regimentNumber}
                      organization={reg.organization}
                      paymentStatus={reg.feeAmount ? reg.paymentStatus : undefined}
                      status={reg.status}
                      qrPayload={reg.qrPayload}
                    />
                  );
                })
              )}
            </section>

            <form onSubmit={handleSaveProfile} className="panel h-fit space-y-4 p-6 lg:col-span-5">
              <div>
                <h2 className="text-3xl">Saved details</h2>
                <p className="text-sm text-white/60">Used to fill in your next registration.</p>
              </div>
              {profileSavedMsg && <p role="status" className="notice">{profileSavedMsg}</p>}
              <label className="block">
                <span className="label">You are a</span>
                <select className="field" value={participantType} onChange={(e) => setParticipantType(e.target.value as ParticipantType)}>
                  {(['ncc-cadet', 'common', 'working-professional', 'school-student'] as ParticipantType[]).map((t) => (
                    <option key={t} value={t}>{formatParticipantTypeLabel(t)}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="label">Phone / WhatsApp</span>
                <input className="field" type="tel" maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)} />
              </label>
              <label className="block">
                <span className="label">{participantType === 'ncc-cadet' ? 'NCC unit and college' : 'College, school or organisation'}</span>
                <input className="field" maxLength={160} value={organization} onChange={(e) => setOrganization(e.target.value)} />
              </label>
              <label className="block">
                <span className="label">Department and year</span>
                <input className="field" maxLength={100} value={departmentYear} onChange={(e) => setDepartmentYear(e.target.value)} />
              </label>
              {participantType === 'ncc-cadet' && (
                <>
                  <label className="block">
                    <span className="label">Regiment number</span>
                    <input className="field" maxLength={60} value={regimentNumber} onChange={(e) => setRegimentNumber(e.target.value)} />
                  </label>
                  <div className="grid gap-4 sm:grid-cols-2">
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
                        {NCC_WINGS.map((w) => <option key={w}>{w}</option>)}
                      </select>
                    </label>
                    <label>
                      <span className="label">Rank</span>
                      <select className="field" value={nccRank} onChange={(e) => setNccRank(e.target.value)}>
                        {getRanksForWing(nccWing).map((r) => <option key={r}>{r}</option>)}
                      </select>
                    </label>
                  </div>
                </>
              )}
              <button type="submit" disabled={savingProfile} className="btn-ink w-full">
                {savingProfile && <Loader2 className="h-5 w-5 animate-spin" />}
                {savingProfile ? 'Saving…' : 'Save details'}
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  );
};
