export type RegistrationTrack =
  | 'visitor'
  | 'triquest'
  | 'warfare-drill'
  | 'warfare-ot'
  | 'warfare-fitness'
  | 'quiz'
  | 'sponsor';

export type ParticipantType =
  | 'ncc-cadet'
  | 'common'
  | 'working-professional'
  | 'school-student';

export type RegistrationStatus = 'Pending' | 'Approved' | 'Waitlisted' | 'Rejected';

export interface RegistrationRecord {
  id: string;
  referenceId: string;
  uid?: string;
  qrPayload?: string;
  track: RegistrationTrack;
  participantType: ParticipantType;
  regimentNumber: string;
  feeAmount: number;
  fullName: string;
  email: string;
  phone: string;
  alternatePhone: string;
  gender: string;
  organization: string;
  departmentYear: string;
  nccWing: string;
  nccRank: string;
  contingentSize: string;
  sponsorCategory: string;
  notes: string;
  paymentStatus: string;
  status: RegistrationStatus;
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  phone: string;
  organization: string;
  departmentYear: string;
  participantType: ParticipantType;
  regimentNumber: string;
  nccWing: string;
  nccRank: string;
  updatedAtIso: string;
}
