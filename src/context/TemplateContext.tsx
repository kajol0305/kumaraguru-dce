import React, { createContext, useContext, useState } from 'react';

export type TemplateId = 'classic' | 'tactical' | 'editorial';

interface TemplateMeta {
  id: TemplateId;
  name: string;
  shortName: string;
  tagline: string;
}

export const TEMPLATES: TemplateMeta[] = [
  {
    id: 'classic',
    name: 'Kumaraguru Classic',
    shortName: 'Classic',
    tagline: 'Bright institutional style inspired by ncc.kumaraguru.in',
  },
  {
    id: 'tactical',
    name: 'Defence Ops Tactical',
    shortName: 'Tactical',
    tagline: 'Dark command-center interface with high-contrast telemetry',
  },
  {
    id: 'editorial',
    name: 'Tri-Service Prestige',
    shortName: 'Prestige',
    tagline: 'Warm ceremonial editorial layout with deep Navy & Crimson',
  },
];

interface TemplateContextValue {
  template: TemplateId;
  setTemplate: (t: TemplateId) => void;
}

const TemplateContext = createContext<TemplateContextValue>({
  template: 'classic',
  setTemplate: () => {},
});

export const TemplateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [template, setTemplate] = useState<TemplateId>('classic');
  return (
    <TemplateContext.Provider value={{ template, setTemplate }}>
      {children}
    </TemplateContext.Provider>
  );
};

export const useTemplate = () => useContext(TemplateContext);
