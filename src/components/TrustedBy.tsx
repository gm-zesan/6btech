import React from 'react';
import { CodeCorpIcon, InnovateIOIcon, DataSysIcon, QuantumLeapIcon, NextGenIcon, VertexIcon } from './icons';

const logos = [
  { name: 'CodeCorp', icon: <CodeCorpIcon /> },
  { name: 'InnovateIO', icon: <InnovateIOIcon /> },
  { name: 'DataSys', icon: <DataSysIcon /> },
  { name: 'QuantumLeap', icon: <QuantumLeapIcon /> },
  { name: 'NextGen', icon: <NextGenIcon /> },
  { name: 'Vertex', icon: <VertexIcon /> },
  { name: 'CloudSphere', icon: <CodeCorpIcon /> },
  { name: 'Momentum', icon: <NextGenIcon /> },
  { name: 'DigitalForge', icon: <DataSysIcon /> },
  { name: 'Apex Solutions', icon: <VertexIcon /> },
];

const extendedLogos = [...logos, ...logos];

const TrustedBy: React.FC = () => {
  return (
    <section className="py-16 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-lg font-semibold text-slate-400 tracking-wider">
          CONTRIBUTION AT TOP COMPANIES
        </h2>
        <div className="mt-8 relative overflow-hidden group">
          <div className="flex animate-scroll group-hover:[animation-play-state:paused]">
            {extendedLogos.map((logo, index) => (
              <div key={index} className="flex-shrink-0 mx-8 flex items-center justify-center h-12 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" title={logo.name}>
                {logo.icon}
              </div>
            ))}
          </div>
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-900 to-transparent pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-slate-900 to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;