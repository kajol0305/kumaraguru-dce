import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query as fsQuery,
  updateDoc,
} from 'firebase/firestore';
import {
  AlertCircle,
  ClipboardList,
  Download,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  calculateRegistrationFee,
  formatFee,
  formatParticipantTypeLabel,
  normalizeParticipantType,
} from '../data/dceData';
import { auth, db, googleProvider } from '../lib/firebase';
import {
  ParticipantType,
  RegistrationRecord,
  RegistrationStatus,
  RegistrationTrack,
} from '../types/registration';
import { DceAccentStripe } from './BrandMarks';
import { buildRegistrationQrPayload } from './QrPassCard';

interface OrganizerPortalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TRACK_NAMES: Record<RegistrationTrack, string> = {
  visitor: 'Officer Conclave & Expo Pass',
  'warfare-drill': 'Warfare · Drill',
  'warfare-ot': 'Warfare · OT',
  'warfare-fitness': 'Warfare · Fitness',
  quiz: 'Warfare · Quiz',
  triquest: 'TriQuest',
  sponsor: 'Partner / Stall',
};

const STATUS_BADGES: Record<RegistrationStatus, string> = {
  Pending: 'bg-white text-[#252525] border-[#252525]/30',
  Approved: 'bg-[#252525] text-[#ffffff] border-[#252525]',
  Waitlisted: 'bg-[#252525]/10 text-[#252525] border-[#252525]/25',
  Rejected: 'bg-[#cc332e] text-[#ffffff] border-[#cc332e]',
};

function csvEscape(value: unknown): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function parseEncodedMetadata(
  rawData: Record<string, unknown>,
  track: RegistrationTrack
): {
  participantType: ParticipantType;
  regimentNumber: string;
  feeAmount: number;
  alternatePhone: string;
  gender: string;
  departmentYear: string;
  nccWing: string;
  nccRank: string;
  contingentSize: string;
  paymentStatus: string;
  cleanNotes: string;
} {
  let rawNotes = String(rawData.notes || '');
  let participantType: ParticipantType = normalizeParticipantType(rawData.participantType);
  let regimentNumber = String(rawData.regimentNumber || '').trim();
  let feeAmount =
    typeof rawData.feeAmount === 'number'
      ? rawData.feeAmount
      : calculateRegistrationFee(track, participantType);
  let alternatePhone = String(rawData.alternatePhone || '').trim();
  let gender = String(rawData.gender || '').trim();
  let departmentYear = String(rawData.departmentYear || '').trim();
  let nccWing = String(rawData.nccWing || '').trim();
  let nccRank = String(rawData.nccRank || '').trim();
  let contingentSize = String(rawData.contingentSize || '').trim();
  let paymentStatus = String(rawData.paymentStatus || '').trim();

  const bracketMatch = rawNotes.match(/^\[([^\]]+)\]\s*/);
  if (bracketMatch) {
    const pairs = bracketMatch[1].split('|').map((s) => s.trim());
    for (const pair of pairs) {
      const idx = pair.indexOf(':');
      if (idx === -1) continue;
      const key = pair.slice(0, idx).trim().toLowerCase();
      const val = pair.slice(idx + 1).trim();
      if (key === 'participant') {
        participantType = normalizeParticipantType(val);
      } else if (key === 'regiment no' && !regimentNumber) {
        regimentNumber = val;
      } else if (key === 'fee') {
        const digits = val.replace(/[^\d]/g, '');
        if (digits) feeAmount = Number(digits);
        else if (val.toLowerCase().includes('free')) feeAmount = 0;
      } else if (key === 'altphone' && !alternatePhone && val !== '-') {
        alternatePhone = val;
      } else if (key === 'gender' && !gender && val !== '-') {
        gender = val;
      } else if (key === 'dept' && !departmentYear && val !== '-') {
        departmentYear = val;
      } else if (key === 'wing' && !nccWing && val !== '-') {
        nccWing = val;
      } else if (key === 'rank' && !nccRank && val !== '-') {
        nccRank = val;
      } else if (key === 'contingent' && !contingentSize && val !== '-') {
        contingentSize = val;
      } else if (key === 'payment' && !paymentStatus) {
        paymentStatus = val;
      }
    }
    rawNotes = rawNotes.replace(/^\[([^\]]+)\]\s*/, '').trim();
  }

  return {
    participantType,
    regimentNumber: regimentNumber || (track === 'sponsor' ? '-' : 'N/A'),
    feeAmount,
    alternatePhone,
    gender,
    departmentYear,
    nccWing,
    nccRank,
    contingentSize,
    paymentStatus: paymentStatus || 'Payment Link Pending',
    cleanNotes: rawNotes,
  };
}

export const OrganizerPortal: React.FC<OrganizerPortalProps> = ({ isOpen, onClose }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState<RegistrationRecord[]>([]);
  const [trackFilter, setTrackFilter] = useState<'all' | RegistrationTrack>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | RegistrationStatus>('all');
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthError(null);
    });
    return () => unsub();
  }, []);

  const fetchRecords = useCallback(async () => {
    setLoading(true);
    setAuthError(null);
    try {
      const q = fsQuery(collection(db, 'registrations'), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      const loaded: RegistrationRecord[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        const track = (data.track as RegistrationTrack) || 'visitor';
        const parsed = parseEncodedMetadata(data, track);
        return {
          id: d.id,
          referenceId: String(data.referenceId || d.id),
          track,
          participantType: parsed.participantType,
          regimentNumber: parsed.regimentNumber,
          feeAmount: parsed.feeAmount,
          fullName: String(data.fullName || ''),
          email: String(data.email || ''),
          phone: String(data.phone || ''),
          alternatePhone: parsed.alternatePhone,
          gender: parsed.gender,
          organization: String(data.organization || ''),
          departmentYear: parsed.departmentYear,
          nccWing: parsed.nccWing,
          nccRank: parsed.nccRank,
          contingentSize: parsed.contingentSize,
          sponsorCategory: String(data.sponsorCategory || ''),
          notes: parsed.cleanNotes,
          paymentStatus: parsed.paymentStatus,
          status: (data.status as RegistrationStatus) || 'Pending',
          createdAt: String(data.createdAtIso || ''),
        };
      });
      setRecords(loaded);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not load registrations from Firestore.';
      if (msg.toLowerCase().includes('permission')) {
        setAuthError(
          'Access denied: Please sign in with the authorized organizer Google account (karishmaanif@gmail.com) and ensure Firestore rules are deployed.'
        );
      } else {
        setAuthError(msg);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen && user) {
      fetchRecords();
    }
  }, [isOpen, user, fetchRecords]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, status: RegistrationStatus) => {
    try {
      await updateDoc(doc(db, 'registrations', id), { status });
      setRecords((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not update status.');
    }
  };

  const handleConfirmPayment = async (item: RegistrationRecord) => {
    const nextPaymentStatus = `Paid · Ref: ORG-${item.referenceId.slice(-6)}`;
    const nextQrPayload = buildRegistrationQrPayload({
      referenceId: item.referenceId,
      track: item.track,
      fullName: item.fullName,
      regimentNumber: item.regimentNumber,
      organization: item.organization,
    });
    try {
      await updateDoc(doc(db, 'registrations', item.id), {
        paymentStatus: nextPaymentStatus,
        qrPayload: nextQrPayload,
        status: 'Approved',
      });
      setRecords((prev) =>
        prev.map((r) =>
          r.id === item.id
            ? {
                ...r,
                paymentStatus: nextPaymentStatus,
                qrPayload: nextQrPayload,
                status: 'Approved',
              }
            : r
        )
      );
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not confirm payment.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'registrations', id));
      setRecords((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not delete registration.');
    }
  };

  const filteredRecords = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return records.filter((item) => {
      if (trackFilter !== 'all' && item.track !== trackFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.regimentNumber.toLowerCase().includes(q) ||
        item.departmentYear.toLowerCase().includes(q) ||
        item.referenceId.toLowerCase().includes(q)
      );
    });
  }, [records, trackFilter, statusFilter, searchText]);

  const handleExportCsv = () => {
    const headers = [
      'Reference ID',
      'Track',
      'Participant Category',
      'Regiment Number',
      'NCC Wing',
      'NCC Rank',
      'Contingent Size',
      'Fee',
      'Payment Status',
      'Status',
      'Full Name',
      'Gender',
      'Email',
      'Phone',
      'Alternate Contact',
      'College / Unit / Company',
      'Department & Year',
      'Sponsor Category',
      'Notes',
      'Submitted At',
    ];
    const rows = filteredRecords.map((item) =>
      [
        item.referenceId,
        TRACK_NAMES[item.track] || item.track,
        item.track === 'sponsor'
          ? 'Partner'
          : formatParticipantTypeLabel(item.participantType),
        item.regimentNumber,
        item.nccWing,
        item.nccRank,
        item.contingentSize,
        formatFee(item.feeAmount, item.track),
        item.paymentStatus,
        item.status,
        item.fullName,
        item.gender,
        item.email,
        item.phone,
        item.alternatePhone,
        item.organization,
        item.departmentYear,
        item.sponsorCategory,
        item.notes,
        item.createdAt,
      ]
        .map(csvEscape)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kumaraguru-dce-registrations.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setRecords([]);
  };

  const counts = useMemo(() => {
    return {
      total: records.length,
      sessions: records.filter((r) => r.track === 'visitor').length,
      warfareDrill: records.filter((r) => r.track === 'warfare-drill').length,
      warfareOt: records.filter((r) => r.track === 'warfare-ot').length,
      triquest: records.filter((r) => r.track === 'triquest').length,
      pending: records.filter((r) => r.status === 'Pending').length,
    };
  }, [records]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#252525]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="organizer-portal-title"
    >
      <div className="w-full max-w-6xl bg-[#ffffff] text-[#252525] rounded-3xl shadow-2xl border border-[#252525]/20 overflow-hidden max-h-[92vh] flex flex-col">
        <DceAccentStripe heightClass="h-1.5" />

        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between gap-4 bg-[#252525] text-[#ffffff]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#cc332e] text-[#ffffff] flex items-center justify-center">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#cc332e]">
                Kumaraguru DCE · Organising Committee
              </span>
              <h2 id="organizer-portal-title" className="text-lg sm:text-xl font-black text-[#ffffff]">
                Kumaraguru DCE Review Desk
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <>
                <span className="hidden md:inline-block text-xs font-semibold text-white/70 mr-1">
                  {user.email}
                </span>
                <button
                  type="button"
                  onClick={fetchRecords}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-[#ffffff] hover:bg-white/20"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={filteredRecords.length === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#cc332e] hover:bg-[#252525] disabled:opacity-50 text-xs font-bold text-[#ffffff]"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Sign out"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-white/80 hover:text-[#cc332e]"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Organizer Portal"
              className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {!user ? (
            <div className="max-w-md mx-auto py-10 space-y-5 text-center">
              <div className="w-14 h-14 rounded-2xl bg-[#252525] text-[#ffffff] flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6 text-[#cc332e]" />
              </div>
              <div>
                <h3 className="text-xl font-black text-[#252525]">Organizer Google Sign-In</h3>
                <p className="mt-1.5 text-sm text-[#252525]/70">
                  Sign in with your authorized organizer Google account (<strong>karishmaanif@gmail.com</strong>) to
                  review, approve, and export live registrations from Cloud Firestore.
                </p>
              </div>

              {authError && (
                <div className="rounded-xl bg-[#cc332e]/10 border border-[#cc332e]/30 p-3 text-xs text-[#cc332e] flex items-center gap-2 text-left">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full py-3.5 px-5 rounded-xl bg-[#cc332e] hover:bg-[#252525] text-[#ffffff] text-sm font-bold transition-colors shadow-sm"
              >
                {loading ? 'Signing in...' : 'Sign in with Google'}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {authError && (
                <div className="rounded-xl bg-[#cc332e]/10 border border-[#cc332e]/30 p-4 text-xs sm:text-sm text-[#cc332e] flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Summary Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { label: 'Total Entries', value: counts.total, color: 'bg-[#252525] text-[#ffffff]' },
                  {
                    label: 'Officer Conclave',
                    value: counts.sessions,
                    color: 'bg-[#ffffff] text-[#252525] border border-[#252525]/20',
                  },
                  {
                    label: 'Warfare · Drill',
                    value: counts.warfareDrill,
                    color: 'bg-[#cc332e]/10 text-[#cc332e] border border-[#cc332e]/30',
                  },
                  {
                    label: 'Warfare · OT',
                    value: counts.warfareOt,
                    color: 'bg-[#cc332e]/10 text-[#cc332e] border border-[#cc332e]/30',
                  },
                  {
                    label: 'TriQuest',
                    value: counts.triquest,
                    color: 'bg-[#252525]/5 text-[#252525] border border-[#252525]/20',
                  },
                  {
                    label: 'Pending Review',
                    value: counts.pending,
                    color: 'bg-[#cc332e] text-[#ffffff]',
                  },
                ].map((stat) => (
                  <div key={stat.label} className={`rounded-2xl p-4 ${stat.color}`}>
                    <div className="text-2xl font-black">{stat.value}</div>
                    <div className="text-[11px] font-bold opacity-80">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Filters */}
              <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#252525]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search name, regiment no, email, ref ID, unit..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#252525]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#cc332e]"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <select
                    value={trackFilter}
                    onChange={(e) => setTrackFilter(e.target.value as 'all' | RegistrationTrack)}
                    className="px-3.5 py-2.5 rounded-xl border border-[#252525]/20 bg-[#ffffff] text-xs font-bold text-[#252525]"
                  >
                    <option value="all">All Events</option>
                    <option value="warfare-drill">Warfare · Drill</option>
                    <option value="warfare-ot">Warfare · OT</option>
                    <option value="warfare-fitness">Warfare · Fitness Challenge</option>
                    <option value="quiz">Warfare · Quiz</option>
                    <option value="triquest">TriQuest</option>
                    <option value="visitor">Officer Conclave &amp; Expo Pass</option>
                    <option value="sponsor">Partner / Stall</option>
                  </select>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as 'all' | RegistrationStatus)}
                    className="px-3.5 py-2.5 rounded-xl border border-[#252525]/20 bg-[#ffffff] text-xs font-bold text-[#252525]"
                  >
                    <option value="all">All Statuses</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Waitlisted">Waitlisted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>

              {/* Records Table */}
              {filteredRecords.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#252525]/25 p-10 text-center text-sm text-[#252525]/60">
                  No matching registrations found yet. Submit a registration using{' '}
                  <strong>Register DCE</strong> to see it appear here live.
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-[#252525]/15">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead className="bg-[#252525] text-[#ffffff] text-[11px] uppercase tracking-wider">
                      <tr>
                        <th className="py-3 px-4">Ref ID &amp; Event</th>
                        <th className="py-3 px-4">Participant / Contact</th>
                        <th className="py-3 px-4">Regiment Number</th>
                        <th className="py-3 px-4">Unit / Institution</th>
                        <th className="py-3 px-4">Fee &amp; Details</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#252525]/10">
                      {filteredRecords.map((item) => (
                        <tr key={item.id} className="hover:bg-[#252525]/[0.03]">
                          <td className="py-3.5 px-4 align-top">
                            <div className="font-mono font-bold text-xs text-[#252525]">{item.referenceId}</div>
                            <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-[#cc332e]/10 text-[#cc332e] text-[11px] font-bold">
                              {TRACK_NAMES[item.track] || item.track}
                            </span>
                            {item.createdAt && (
                              <div className="mt-1 text-[10px] text-[#252525]/50">
                                {new Date(item.createdAt).toLocaleString()}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 align-top">
                            <div className="font-bold text-[#252525]">
                              {item.fullName}
                              {item.gender ? ` (${item.gender})` : ''}
                            </div>
                            <div className="text-xs text-[#252525]/75">{item.email}</div>
                            <div className="text-xs text-[#252525]/60">
                              {item.phone}
                              {item.alternatePhone ? ` · Alt: ${item.alternatePhone}` : ''}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 align-top">
                            <div className="font-mono font-bold text-xs text-[#252525]">
                              {item.regimentNumber}
                            </div>
                            {item.track !== 'sponsor' && (
                              <div className="text-[11px] text-[#252525]/65 mt-0.5">
                                {formatParticipantTypeLabel(item.participantType)}
                                {item.nccRank ? ` · ${item.nccRank}` : ''}
                                {item.nccWing ? ` · ${item.nccWing}` : ''}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 align-top">
                            <div className="text-[#252525]/85 font-medium">{item.organization}</div>
                            {item.departmentYear && (
                              <div className="text-[11px] text-[#252525]/60 mt-0.5">{item.departmentYear}</div>
                            )}
                            {item.contingentSize && (
                              <div className="text-[11px] font-semibold text-[#cc332e] mt-0.5">
                                Contingent: {item.contingentSize}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 align-top text-xs text-[#252525]/75 space-y-1">
                            <div className="font-extrabold text-[#cc332e]">
                              {formatFee(item.feeAmount, item.track)}
                            </div>
                            <div className="text-[11px] text-[#252525]/60">{item.paymentStatus}</div>
                            {item.feeAmount > 0 &&
                              item.track !== 'sponsor' &&
                              !item.paymentStatus.toLowerCase().startsWith('paid') && (
                                <button
                                  type="button"
                                  onClick={() => handleConfirmPayment(item)}
                                  className="mt-1 px-2.5 py-1 rounded-full bg-[#252525] hover:bg-[#cc332e] text-white text-[10px] font-bold transition-colors"
                                >
                                  Confirm Paid &amp; Unlock QR
                                </button>
                              )}
                            {item.sponsorCategory && (
                              <div>
                                <strong>Category:</strong> {item.sponsorCategory}
                              </div>
                            )}
                            {item.notes && <div className="text-[#252525]/65 italic">“{item.notes}”</div>}
                          </td>
                          <td className="py-3.5 px-4 align-top">
                            <select
                              value={item.status}
                              onChange={(e) =>
                                handleStatusChange(item.id, e.target.value as RegistrationStatus)
                              }
                              className={`px-2.5 py-1 rounded-full text-xs font-bold border focus:outline-none ${STATUS_BADGES[item.status]}`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Approved">Approved</option>
                              <option value="Waitlisted">Waitlisted</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </td>
                          <td className="py-3.5 px-4 align-top text-right">
                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              title="Delete entry"
                              className="p-2 rounded-lg text-[#252525]/45 hover:text-[#cc332e] hover:bg-[#cc332e]/10 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
