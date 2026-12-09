import React, { useEffect, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, X, ShieldCheck, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';
import { db } from '../lib/firebase';
import { RegistrationTrack } from '../types/registration';

interface RegistrationModalProps {
  isOpen: boolean;
  initialTrack: RegistrationTrack;
  onClose: () => void;
}

const TRACK_LABELS: Record<RegistrationTrack, string> = {
  visitor: 'Expo Visitor',
  triquest: 'TriQuest (SSB)',
  'warfare-ot': 'Warfare: Obstacle Training (OT)',
  'warfare-drill': 'Warfare: Contingent Drill',
  'warfare-fitness': 'Warfare: Fitness Challenge',
  sponsor: 'Sponsor / Partner',
};

function generateReferenceId(track: RegistrationTrack): string {
  const prefixes: Record<RegistrationTrack, string> = {
    triquest: 'TQ',
    'warfare-ot': 'WOT',
    'warfare-drill': 'WDR',
    'warfare-fitness': 'WFT',
    visitor: 'VS',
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
  const [track, setTrack] = useState<RegistrationTrack>(initialTrack);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [sponsorCategory, setSponsorCategory] = useState('SSB Coaching Institution');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedRef, setSavedRef] = useState<{ referenceId: string; fullName: string; track: RegistrationTrack } | null>(
    null
  );

  useEffect(() => {
    setTrack(initialTrack);
    setSavedRef(null);
    setErrorMsg(null);
  }, [initialTrack, isOpen]);

  if (!isOpen) return null;

  const isWarfare = track.startsWith('warfare-');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    const referenceId = generateReferenceId(track);
    const trimmedName = fullName.trim();

    try {
      await addDoc(collection(db, 'registrations'), {
        referenceId,
        track,
        fullName: trimmedName,
        email: email.trim(),
        phone: phone.trim(),
        organization: organization.trim(),
        sponsorCategory: track === 'sponsor' ? sponsorCategory : '',
        notes: notes.trim(),
        status: 'Pending',
        createdAt: serverTimestamp(),
        createdAtIso: new Date().toISOString(),
      });

      setSavedRef({ referenceId, fullName: trimmedName, track });
      setFullName('');
      setEmail('');
      setPhone('');
      setOrganization('');
      setNotes('');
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dce-modal-title"
    >
      <div className="relative w-full max-w-2xl rounded-3xl bg-white text-slate-900 shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="h-1.5 w-full grid grid-cols-3">
          <div className="bg-[#D91E27]" />
          <div className="bg-[#002D62]" />
          <div className="bg-[#5EB6E4]" />
        </div>

        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600">
              Kumaraguru DCE · NCC of Kumaraguru
            </span>
            <h3 id="dce-modal-title" className="text-xl font-black text-slate-900">
              Kumaraguru DCE Registration Desk
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Select Event / Registration Track
            </div>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(TRACK_LABELS) as RegistrationTrack[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setTrack(key);
                    setSavedRef(null);
                    setErrorMsg(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    track === key
                      ? key.startsWith('warfare-')
                        ? 'bg-red-600 text-white'
                        : 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {TRACK_LABELS[key]}
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-xs sm:text-sm text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {savedRef ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-700">
                Reference ID · {savedRef.referenceId}
              </div>
              <h4 className="text-xl font-black text-slate-900">
                {TRACK_LABELS[savedRef.track]} Registration Confirmed
              </h4>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you, <strong className="text-slate-900">{savedRef.fullName}</strong>. Your registration for{' '}
                <strong>{TRACK_LABELS[savedRef.track]}</strong> has been saved to Cloud Firestore with status{' '}
                <strong>Pending</strong>.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-blue-700 transition-colors"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {track === 'sponsor'
                      ? 'Contact Person Name *'
                      : track === 'warfare-drill'
                        ? 'Contingent Commander / Name *'
                        : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Karthik Subramanian"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    maxLength={160}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@institution.edu"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    minLength={6}
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {track === 'sponsor'
                      ? 'Company / Organization Name *'
                      : isWarfare
                        ? 'NCC Unit / Battalion & College *'
                        : 'College / Institution *'}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={160}
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder={
                      track === 'sponsor'
                        ? 'e.g. SSB Coaching Academy / Defence Start-up'
                        : isWarfare
                          ? 'e.g. 4 TN BN NCC · KCT'
                          : 'e.g. Kumaraguru College of Technology'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              {track === 'sponsor' && (
                <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Partner Category</label>
                  <select
                    value={sponsorCategory}
                    onChange={(e) => setSponsorCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-orange-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="SSB Coaching Institution">SSB Coaching Institution</option>
                    <option value="Defence Start-up">Defence Start-up</option>
                    <option value="Industry Partner">Industry / Ecosystem Partner</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {track === 'warfare-drill'
                    ? 'Contingent Size / Cadet Details (Optional)'
                    : 'Additional Details (Optional)'}
                </label>
                <textarea
                  rows={2}
                  maxLength={1000}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    track === 'warfare-drill'
                      ? 'Optional: number of cadets in contingent, rank, or unit notes'
                      : 'Optional: cadet rank, wing (Army/Navy/Air), or special notes'
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
                  <span>Saved directly to Kumaraguru DCE Cloud Firestore</span>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-bold transition-colors"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit {TRACK_LABELS[track].split(':')[0]} Registration</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
