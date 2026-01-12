
import React from 'react';
import { VerbBreakdown, NounBreakdown } from '../types';

interface AnalysisCardProps {
  verbs: VerbBreakdown[];
  nouns: NounBreakdown[];
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({ verbs, nouns }) => {
  return (
    <div className="mt-4 bg-white/50 backdrop-blur-sm rounded-xl border border-emerald-100 overflow-hidden text-sm">
      <div className="flex divide-x divide-emerald-100">
        <div className="flex-1 p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-3 flex items-center">
            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            Verbi Chiave
          </h4>
          <div className="space-y-3">
            {verbs.map((v, i) => (
              <div key={i} className="border-l-2 border-emerald-200 pl-2">
                <div className="font-semibold text-emerald-900">
                  {v.conjugated} <span className="text-xs font-normal text-emerald-600 italic">({v.original})</span>
                </div>
                <div className="text-xs text-slate-600">{v.meaning} — {v.notes}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 mb-3 flex items-center">
            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" /></svg>
            Vocabolario
          </h4>
          <div className="space-y-2">
            {nouns.map((n, i) => (
              <div key={i} className="flex justify-between items-baseline">
                <span className="font-medium text-amber-900">
                  {n.word} 
                  <span className={`ml-1 text-[10px] px-1 rounded ${n.gender === 'M' ? 'bg-blue-50 text-blue-600' : n.gender === 'F' ? 'bg-pink-50 text-pink-600' : 'bg-slate-50 text-slate-600'}`}>
                    {n.gender}
                  </span>
                </span>
                <span className="text-xs text-slate-500">{n.meaning}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
