export type RegistrationTrack =
  | 'visitor'
  | 'triquest'
  | 'warfare-drill'
  | 'warfare-ot'
  | 'warfare-fitness'
  | 'sponsor';

export type ParticipantType = 'ncc-cadet' | 'common';

export type RegistrationStatus = 'Pending' | 'Approved' | 'Waitlisted' | 'Rejected';

export interface RegistrationRecord {
  id: string;
  referenceId: string;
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
