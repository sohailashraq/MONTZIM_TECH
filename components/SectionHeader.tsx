import React from 'react';

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="text-center mb-12">
    <h2 className="text-4xl md:text-5xl font-black mb-4 drop-shadow-[0_2px_10px_rgba(212,175,55,0.3)]">
      <span className="text-gradient-gold">{title}</span>
    </h2>
    {subtitle && <p className="text-slate-400 max-w-2xl mx-auto text-lg">{subtitle}</p>}
  </div>
);

export default SectionHeader;