import React from 'react';
import { Phone } from 'lucide-react';
import { DceContactPerson } from '../data/dceData';

interface ContactLeadCardProps {
  title: string;
  subtitle?: string;
  leads: readonly DceContactPerson[];
  compactSidebar?: boolean;
}

export const ContactLeadCard: React.FC<ContactLeadCardProps> = ({
  title,
  subtitle,
  leads,
  compactSidebar = false,
}) => {
  return (
    <div
      className={`rounded-3xl bg-[#222222] border border-white/15 shadow-xl ${
        compactSidebar ? 'p-5 space-y-3' : 'p-6 sm:p-8 space-y-5'
      }`}
    >
      <div className="space-y-1">
        <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#cc332e]">
          {title}
        </div>
        {subtitle && (
          <p className="text-xs sm:text-sm text-white/70">{subtitle}</p>
        )}
      </div>

      <div
        className={
          compactSidebar
            ? 'grid grid-cols-1 gap-3'
            : leads.length > 1
              ? 'grid grid-cols-1 sm:grid-cols-2 gap-3.5'
              : 'grid grid-cols-1 gap-3.5'
        }
      >
        {leads.map((lead) => (
          <a
            key={lead.phone}
            href={`tel:+91${lead.phone}`}
            className="flex items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-black/45 border border-white/15 hover:border-[#cc332e] transition-colors group"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#cc332e]">
                {lead.role}
              </div>
              <div className="text-base font-black text-[#ffffff] leading-snug mt-0.5 truncate">
                {lead.name}
              </div>
              <div className="text-xs sm:text-sm font-mono font-bold text-white/80 mt-0.5">
                +91 {lead.phone}
              </div>
            </div>
            <span className="w-9 h-9 rounded-full bg-[#cc332e] group-hover:bg-[#b52b27] text-[#ffffff] flex items-center justify-center shrink-0 transition-colors">
              <Phone className="w-4 h-4" />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};
