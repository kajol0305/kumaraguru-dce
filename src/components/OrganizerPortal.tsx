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
  ClipboardList,
  Download,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Trash2,
  X,
  AlertCircle,
} from 'lucide-react';
import { auth, db, googleProvider } from '../lib/firebase';
import {
  RegistrationRecord,
  RegistrationStatus,
  RegistrationTrack,
} from '../types/registration';

interface OrganizerPortalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TRACK_NAMES: Record<RegistrationTrack, string> = {
  triquest: 'TriQuest',
  'warfare-ot': 'Warfare · OT',
  'warfare-drill': 'Warfare · Drill',
  'warfare-fitness': 'Warfare · Fitness',
  visitor: 'Expo Visitor',
  sponsor: 'Sponsor / Partner',
};

const STATUS_BADGES: Record<RegistrationStatus, string> = {
  Pending: 'bg-amber-50 text-amber-700 border-amber-200',
  Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Waitlisted: 'bg-blue-50 text-blue-700 border-blue-200',
  Rejected: 'bg-red-50 text-red-700 border-red-200',
};

function csvEscape(value: unknown): string {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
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
        const data = d.data();
        return {
          id: d.id,
          referenceId: String(data.referenceId || d.id),
          track: (data.track as RegistrationTrack) || 'visitor',
          fullName: String(data.fullName || ''),
          email: String(data.email || ''),
          phone: String(data.phone || ''),
          organization: String(data.organization || ''),
          sponsorCategory: String(data.sponsorCategory || ''),
          notes: String(data.notes || ''),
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

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'registrations', id));
      setRecords((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not delete registration.');
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'Reference ID',
      'Track',
      'Status',
      'Full Name',
      'Email',
      'Phone',
      'College / Unit / Company',
      'Sponsor Category',
      'Notes',
      'Submitted At',
    ];
    const rows = filteredRecords.map((item) =>
      [
        item.referenceId,
        TRACK_NAMES[item.track] || item.track,
        item.status,
        item.fullName,
        item.email,
        item.phone,
        item.organization,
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
        item.referenceId.toLowerCase().includes(q)
      );
    });
  }, [records, trackFilter, statusFilter, searchText]);

  const counts = useMemo(() => {
    return {
      total: records.length,
      triquest: records.filter((r) => r.track === 'triquest').length,
      warfareOt: records.filter((r) => r.track === 'warfare-ot').length,
      warfareDrill: records.filter((r) => r.track === 'warfare-drill').length,
      warfareFitness: records.filter((r) => r.track === 'warfare-fitness').length,
      pending: records.filter((r) => r.status === 'Pending').length,
    };
  }, [records]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="organizer-portal-title"
    >
      <div className="w-full max-w-6xl bg-white text-slate-900 rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        <div className="h-1.5 w-full grid grid-cols-3">
          <div className="bg-[#D91E27]" />
          <div className="bg-[#002D62]" />
          <div className="bg-[#5EB6E4]" />
        </div>

        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600">
                Kumaraguru DCE · Organising Committee
              </span>
              <h2 id="organizer-portal-title" className="text-lg sm:text-xl font-black text-slate-900">
                Kumaraguru DCE Review Desk
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <>
                <span className="hidden md:inline-block text-xs font-semibold text-slate-500 mr-1">
                  {user.email}
                </span>
                <button
                  type="button"
                  onClick={fetchRecords}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span className="hidden sm:inline">Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={filteredRecords.length === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-xs font-bold text-white"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Sign out"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:text-red-600"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Organizer Portal"
              className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/70"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {!user ? (
            <div className="max-w-md mx-auto py-10 space-y-5 text-center">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">Organizer Google Sign-In</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Sign in with your authorized organizer Google account (<strong>karishmaanif@gmail.com</strong>) to
                  review, approve, and export live registrations from Cloud Firestore.
                </p>
              </div>

              {authError && (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700 flex items-center gap-2 text-left">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full py-3.5 px-5 rounded-xl bg-slate-900 hover:bg-blue-700 text-white text-sm font-bold transition-colors shadow-sm"
              >
                {loading ? 'Signing in...' : 'Sign in with Google'}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {authError && (
                <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-xs sm:text-sm text-red-700 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              {/* Summary Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { label: 'Total Entries', value: counts.total, color: 'bg-slate-900 text-white' },
                  {
                    label: 'TriQuest',
                    value: counts.triquest,
                    color: 'bg-blue-50 text-blue-800 border border-blue-200',
                  },
                  {
                    label: 'Warfare · OT',
                    value: counts.warfareOt,
                    color: 'bg-red-50 text-red-800 border border-red-200',
                  },
                  {
                    label: 'Warfare · Drill',
                    value: counts.warfareDrill,
                    color: 'bg-slate-100 text-slate-800 border border-slate-200',
                  },
                  {
                    label: 'Warfare · Fitness',
                    value: counts.warfareFitness,
                    color: 'bg-orange-50 text-orange-800 border border-orange-200',
                  },
                  {
                    label: 'Pending Review',
                    value: counts.pending,
                    color: 'bg-amber-50 text-amber-800 border border-amber-200',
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
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search name, email, ref ID, college or unit..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <select
                    value={trackFilter}
                    onChange={(e) => setTrackFilter(e.target.value as 'all' | RegistrationTrack)}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700"
                  >
                    <option value="all">All Tracks</option>
                    <option value="triquest">TriQuest (SSB)</option>
                    <option value="warfare-ot">Warfare · Obstacle Training (OT)</option>
                    <option value="warfare-drill">Warfare · Contingent Drill</option>
                    <option value="warfare-fitness">Warfare · Fitness Challenge</option>
                    <option value="visitor">Expo Visitor</option>
                    <option value="sponsor">Sponsor / Partner</option>
                  </select>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as 'all' | RegistrationStatus)}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700"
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
                <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
                  No matching registrations found yet. Submit a registration using{' '}
                  <strong>Register DCE</strong> to see it appear here live.
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="py-3 px-4">Ref ID &amp; Track</th>
                        <th className="py-3 px-4">Participant / Contact</th>
                        <th className="py-3 px-4">Institution / Unit / Company</th>
                        <th className="py-3 px-4">Notes / Category</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredRecords.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4 align-top">
                            <div className="font-mono font-bold text-xs text-slate-900">{item.referenceId}</div>
                            <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-bold">
                              {TRACK_NAMES[item.track] || item.track}
                            </span>
                            {item.createdAt && (
                              <div className="mt-1 text-[10px] text-slate-400">
                                {new Date(item.createdAt).toLocaleString()}
                              </div>
                            )}
                          </td>
                          <td className="py-3.5 px-4 align-top">
                            <div className="font-bold text-slate-900">{item.fullName}</div>
                            <div className="text-xs text-slate-600">{item.email}</div>
                            <div className="text-xs text-slate-500">{item.phone}</div>
                          </td>
                          <td className="py-3.5 px-4 align-top text-slate-700 font-medium">
                            {item.organization}
                          </td>
                          <td className="py-3.5 px-4 align-top text-xs text-slate-600 space-y-1">
                            {item.sponsorCategory && (
                              <div>
                                <strong>Category:</strong> {item.sponsorCategory}
                              </div>
                            )}
                            {item.notes && <div className="text-slate-500 italic">“{item.notes}”</div>}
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
                              className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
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
