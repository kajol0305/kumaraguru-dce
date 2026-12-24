import React from 'react';
import { CalendarClock } from 'lucide-react';
import { NO_ON_SPOT, REGISTRATION_DEADLINES, registrationState } from '../data/dceData';
import { RegistrationTrack } from '../types/registration';

/** "Last date to register" with the no on-spot registration warning. Shows nothing for sponsors. */
export const DeadlineNote: React.FC<{ track: RegistrationTrack; className?: string }> = ({ track, className = '' }) => {
  const deadline = REGISTRATION_DEADLINES[track];
  if (!deadline) return null;
  return (
    <p className={`flex items-start gap-2 text-sm ${className}`}>
      <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-red" />
      <span>
        {registrationState(track) === 'closed' ? 'Registration closed on ' : 'Last date to register: '}
        <strong className="font-bold text-white">{deadline.label}</strong>. {NO_ON_SPOT}
      </span>
    </p>
  );
};
