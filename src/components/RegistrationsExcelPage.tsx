import React, { useCallback, useEffect, useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  getDocs,
  orderBy,
  query as fsQuery,
} from 'firebase/firestore';
import {
  AlertCircle,
  Download,
  FileSpreadsheet,
  Lock,
  LogOut,
  RefreshCw,
  Search,
} from 'lucide-react';
import {
  calculateRegistrationFee,
  DceRoute,
  formatFee,
  formatParticipantTypeLabel,
  normalizeParticipantType,
  TRACK_LABELS,
} from '../data/dceData';
import { auth, db, googleProvider } from '../lib/firebase';
import {
  ParticipantType,
  RegistrationRecord,
  RegistrationStatus,
  RegistrationTrack,
} from '../types/registration';

interface RegistrationsExcelPageProps {
  onNavigate: (route: DceRoute) => void;
}

function parseRecordData(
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
    paymentStatus: paymentStatus || 'Pending',
    cleanNotes: rawNotes,
  };
}

function toExcelRow(item: RegistrationRecord) {
  return {
    'Reference ID': item.referenceId,
    Track: TRACK_LABELS[item.track] || item.track,
    'Participant Category':
      item.track === 'sponsor'
        ? 'Sponsor / Exhibitor'
        : formatParticipantTypeLabel(item.participantType),
    'Full Name': item.fullName,
    Email: item.email,
    Phone: item.phone,
    'Alternate Phone': item.alternatePhone || '-',
    Gender: item.gender || '-',
    'Regiment Number': item.regimentNumber,
    'NCC Wing': item.nccWing || '-',
    'NCC Rank': item.nccRank || '-',
    'Contingent Size': item.contingentSize || '-',
    'College / Unit / Company': item.organization,
    'Department & Year': item.departmentYear || '-',
    'Sponsor / Stall Tier': item.sponsorCategory || '-',
    Fee: formatFee(item.feeAmount, item.track),
    'Payment Status': item.paymentStatus,
    'Approval Status': item.status,
    Notes: item.notes || '-',
    'Submitted At': item.createdAt,
  };
}

export const RegistrationsExcelPage: React.FC<RegistrationsExcelPageProps> = ({
  onNavigate,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState<RegistrationRecord[]>([]);
  const [trackFilter, setTrackFilter] = useState<'all' | RegistrationTrack>('all');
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
        const parsed = parseRecordData(data, track);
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
      const msg = err instanceof Error ? err.message : 'Could not load registrations.';
      if (msg.toLowerCase().includes('permission')) {
        setAuthError(
          'Access denied. Sign in with the authorised organiser Google account (kct8087815@gmail.com).'
        );
      } else {
        console.error(err);
        setAuthError('The registrations could not be loaded. Check your internet connection and press Refresh.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchRecords();
    }
  }, [user, fetchRecords]);

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
      setAuthError('Google sign-in did not finish. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredRecords = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return records.filter((item) => {
      if (trackFilter !== 'all' && item.track !== trackFilter) return false;
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.regimentNumber.toLowerCase().includes(q) ||
        item.referenceId.toLowerCase().includes(q) ||
        item.sponsorCategory.toLowerCase().includes(q)
      );
    });
  }, [records, trackFilter, searchText]);

  const handleDownloadXlsx = () => {
    const wb = XLSX.utils.book_new();
    const allRows = records.map(toExcelRow);
    const appendSheet = (name: string, rows: ReturnType<typeof toExcelRow>[]) => {
      const safeRows = rows.length
        ? rows
        : [
            {
              'Reference ID': 'No registrations yet',
              Track: name,
              'Participant Category': '-',
              'Full Name': '-',
              Email: '-',
              Phone: '-',
              'Alternate Phone': '-',
              Gender: '-',
              'Regiment Number': '-',
              'NCC Wing': '-',
              'NCC Rank': '-',
              'Contingent Size': '-',
              'College / Unit / Company': '-',
              'Department & Year': '-',
              'Sponsor / Stall Tier': '-',
              Fee: '-',
              'Payment Status': '-',
              'Approval Status': '-',
              Notes: '-',
              'Submitted At': '-',
            },
          ];
      const ws = XLSX.utils.json_to_sheet(safeRows);
      XLSX.utils.book_append_sheet(wb, ws, name);
    };

    appendSheet('All Registrations', allRows);
    appendSheet(
      'Warfare Drill',
      records.filter((r) => r.track === 'warfare-drill').map(toExcelRow)
    );
    appendSheet(
      'Warfare OT',
      records.filter((r) => r.track === 'warfare-ot').map(toExcelRow)
    );
    appendSheet(
      'Warfare Fitness',
      records.filter((r) => r.track === 'warfare-fitness').map(toExcelRow)
    );
    appendSheet(
      'Warfare Quiz',
      records.filter((r) => r.track === 'quiz').map(toExcelRow)
    );
    appendSheet(
      'TriQuest',
      records.filter((r) => r.track === 'triquest').map(toExcelRow)
    );
    appendSheet(
      'Sponsors & Stalls',
      records.filter((r) => r.track === 'sponsor').map(toExcelRow)
    );

    const dateStamp = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(wb, `Kumaraguru-DCE-2027-Registrations-${dateStamp}.xlsx`);
  };

  return (
    <div className="min-h-screen bg-[#252525] text-[#ffffff] pt-24 pb-16 px-4 sm:px-6 lg:px-16">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="rounded-3xl bg-[#252525] border border-white/15 p-6 flex flex-wrap items-center justify-between gap-4 shadow-2xl">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#cc332e] flex items-center justify-center">
              <FileSpreadsheet className="w-6 h-6 text-[#ffffff]" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white/70">
                DCE 2027, live registrations
              </div>
              <h1 className="text-3xl">Registrations sheet</h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {user && (
              <>
                <button
                  type="button"
                  onClick={fetchRecords}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-sm font-bold transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadXlsx}
                  disabled={!records.length}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#cc332e] hover:bg-white hover:text-[#252525] disabled:opacity-50 text-[#ffffff] text-sm font-bold transition-colors shadow-lg"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Excel</span>
                </button>
                <button
                  type="button"
                  onClick={() => signOut(auth)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/20 hover:border-[#cc332e] text-sm font-bold transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign out</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-4 py-2 rounded-full bg-[#ffffff] text-[#252525] text-sm font-bold hover:bg-white/90"
            >
              Home
            </button>
          </div>
        </div>

        {!user ? (
          <div className="rounded-3xl bg-[#ffffff] text-[#252525] p-10 text-center max-w-lg mx-auto space-y-4 shadow-2xl">
            <Lock className="w-10 h-10 text-[#cc332e] mx-auto" />
            <h2 className="text-3xl">Organiser access required</h2>
            <p className="text-sm text-[#252525]/75 leading-relaxed">
              Sign in with the authorised organiser Google account to view the live table and download the Excel workbook of all DCE 2027 registrations.
            </p>
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#cc332e] hover:bg-[#252525] text-[#ffffff] text-sm font-bold transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Continue with Google</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {authError && (
              <div className="rounded-2xl bg-[#cc332e]/20 border border-[#cc332e] p-4 flex items-start gap-2.5 text-sm text-[#ffffff]">
                <AlertCircle className="w-5 h-5 text-[#cc332e] shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <div className="rounded-2xl bg-[#252525] border border-white/15 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['all', `All (${records.length})`],
                    ['warfare-drill', 'Drill'],
                    ['warfare-ot', 'Obstacle Training'],
                    ['warfare-fitness', 'Physical Fitness'],
                    ['quiz', 'Quiz'],
                    ['triquest', 'TriQuest'],
                    ['sponsor', 'Sponsors and stalls'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTrackFilter(key)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-bold transition-colors ${
                      trackFilter === key
                        ? 'bg-[#cc332e] text-[#ffffff]'
                        : 'bg-white/10 text-white/75 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-white/50 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  aria-label="Search registrations"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search name or reference"
                  className="w-full pl-9 pr-3.5 py-2 rounded-full bg-black/40 border border-white/20 text-sm text-[#ffffff] focus:outline-none focus:border-[#cc332e]"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#ffffff] text-[#252525] border border-white/20 overflow-hidden shadow-2xl">
              <div className="overflow-x-auto max-h-[65vh]" tabIndex={0} role="region" aria-label="Registrations table">
                <table className="w-full text-left text-sm border-collapse">
                  <thead className="bg-[#252525] text-[#ffffff] sticky top-0 z-10">
                    <tr>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">Reference</th>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">Event</th>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">Full name</th>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">Category</th>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">Regiment number</th>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">Wing and rank</th>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">Fee</th>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">Phone and emergency contact</th>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">Email</th>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">College or organisation</th>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">Department and year</th>
                      <th className="py-3 px-3 border-r border-white/10 whitespace-nowrap">Sponsor or stall</th>
                      <th className="py-3 px-3 whitespace-nowrap">Submitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#252525]/10">
                    {filteredRecords.map((item) => (
                      <tr key={item.id} className="hover:bg-[#cc332e]/[0.05]">
                        <td className="py-2.5 px-3 font-bold text-[#cc332e] whitespace-nowrap">
                          {item.referenceId}
                        </td>
                        <td className="py-2.5 px-3 font-bold whitespace-nowrap">
                          {TRACK_LABELS[item.track] || item.track}
                        </td>
                        <td className="py-2.5 px-3 font-semibold whitespace-nowrap">
                          {item.fullName}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {item.track === 'sponsor'
                            ? 'Sponsor or stall'
                            : formatParticipantTypeLabel(item.participantType)}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {item.regimentNumber}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {[item.nccWing, item.nccRank].filter(Boolean).join(', ') || '-'}
                        </td>
                        <td className="py-2.5 px-3 font-bold whitespace-nowrap">
                          {formatFee(item.feeAmount, item.track)}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {item.phone}
                          {item.alternatePhone ? ` / ${item.alternatePhone}` : ''}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">{item.email}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap">{item.organization}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {item.departmentYear || '-'}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {item.sponsorCategory || '-'}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {item.createdAt ? item.createdAt.slice(0, 16).replace('T', ' ') : '-'}
                        </td>
                      </tr>
                    ))}
                    {!filteredRecords.length && (
                      <tr>
                        <td colSpan={13} className="py-10 text-center text-[#252525]/60 font-medium">
                          {loading ? 'Loading registrations…' : 'No registrations found.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
