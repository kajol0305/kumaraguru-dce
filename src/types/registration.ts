export type RegistrationTrack =
  | 'triquest'
  | 'warfare-ot'
  | 'warfare-drill'
  | 'warfare-fitness'
  | 'visitor'
  | 'sponsor';

export type RegistrationStatus = 'Pending' | 'Approved' | 'Waitlisted' | 'Rejected';

export interface RegistrationRecord {
  id: string;
  referenceId: string;
  track: RegistrationTrack;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  sponsorCategory: string;
  notes: string;
  status: RegistrationStatus;
  createdAt: string;
}
