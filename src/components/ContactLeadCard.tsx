import React from 'react';
import { Phone } from 'lucide-react';
import { DceContactPerson } from '../data/dceData';

interface ContactLeadCardProps {
  title: string;
  subtitle?: string;
  leads: readonly DceContactPerson[];
  compactSidebar?: boolean;
}

export const ContactLeadCard: React.FC<ContactLeadCardProps> = ({ title, subtitle, leads, compactSidebar = false }) => (
  <div className={`panel text-white ${compactSidebar ? 'p-5' : 'p-6 sm:p-8'}`}>
    <h2 className={`font-display font-bold ${compactSidebar ? 'text-2xl' : 'text-3xl'}`}>{title}</h2>
    {subtitle && <p className="mt-1 text-white/70">{subtitle}</p>}
    <div className={`mt-4 grid gap-3 ${!compactSidebar && leads.length > 1 ? 'sm:grid-cols-2' : ''}`}>
      {leads.map((lead) => (
        <a key={lead.phone} href={`tel:+91${lead.phone}`} className="group flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 p-3 hover:border-red">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red text-white group-hover:bg-white group-hover:text-red">
            <Phone className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block font-semibold leading-tight">{lead.name}</span>
            <span className="block text-sm text-white/60">
              {lead.role}, +91 {lead.phone}
            </span>
          </span>
        </a>
      ))}
    </div>
  </div>
);
