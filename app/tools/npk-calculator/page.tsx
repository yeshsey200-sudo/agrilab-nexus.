'use client';

import React, { useState, useMemo } from 'react';
import { Info, AlertTriangle, FileText, CheckCircle2 } from 'lucide-react';
import { AgriLabSolver, Fertilizer } from '@/lib/math/AgriLabSolver';

const PRESET_FERTILIZERS: Fertilizer[] = [
  { id: 'urea', name: 'Urea', n: 46, p: 0, k: 0 },
  { id: 'dap', name: 'DAP', n: 18, p: 46, k: 0 },
  { id: 'mop', name: 'MOP', n: 0, p: 0, k: 60 },
  { id: 'sop', name: 'SOP', n: 0, p: 0, k: 50 },
];

export default function NPKCalculatorPage() {
  const [target, setTarget] = useState({ n: 120, p: 60, k: 40 });
  const [selectedIds, setSelectedIds] = useState<string[]>(['urea', 'dap', 'mop']);
  const [customEnabled, setCustomEnabled] = useState(false);
  const [customFert, setCustomFert] = useState<Fertilizer>({ id: 'custom', name: 'Custom NPK', n: 12, p: 32, k: 16 });

  const result = useMemo(() => {
    const activeSources = PRESET_FERTILIZERS.filter(f => selectedIds.includes(f.id));
    if (customEnabled) activeSources.push(customFert);
    return AgriLabSolver.solve(target, activeSources);
  }, [target, selectedIds, customEnabled, customFert]);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="bg-white border-b border-slate-200 pt-12 pb-8 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-extrabold text-slate-900">Fertilizer & NPK Calculator</h1>
          <p className="mt-2 text-slate-600">Calculate application quantities from N–P₂O₅–K₂O requirements.</p>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-6 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-sm font-bold text-slate-500 uppercase mb-4 tracking-wider">1. Targets (kg/ha)</h2>
            <div className="grid grid-cols-3 gap-4">
              {['n', 'p', 'k'].map((nut) => (
                <div key={nut}>
                  <label className="block text-xs font-bold text-slate-700 mb-1 uppercase">{nut === 'p' ? 'P₂O₅' : nut === 'k' ? 'K₂O' : 'N'}</label>
                  <input type="number" value={target[nut as keyof typeof target]} onChange={(e) => setTarget({...target, [nut]: Number(e.target.value)})} className="w-full bg-slate-50 border rounded-lg px-3 py-2 font-bold outline-none focus:ring-2 focus:ring-green-500" />
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-sm font-bold text-slate-500 uppercase mb-4 tracking-wider">2. Available Sources</h2>
            <div className="space-y-2">
              {PRESET_FERTILIZERS.map(f => (
                <label key={f.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50 cursor-pointer">
                  <div className="flex items-center">
                    <input type="checkbox" checked={selectedIds.includes(f.id)} onChange={(e) => e.target.checked ? setSelectedIds([...selectedIds, f.id]) : setSelectedIds(selectedIds.filter(id => id !== f.id))} />
                    <span className="ml-3 font-medium text-slate-800">{f.name}</span>
                  </div>
                  <span className="text-xs text-slate-400">{f.n}-{f.p}-{f.k}</span>
                </label>
              ))}
            </div>
            <div className="mt-4 p-3 border-t border-dashed">
                <label className="flex items-center text-sm font-bold text-green-700 cursor-pointer">
                    <input type="checkbox" checked={customEnabled} onChange={() => setCustomEnabled(!customEnabled)} />
                    <span className="ml-2">Use Custom NPK</span>
                </label>
            </div>
          </section>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900 rounded-2xl shadow-xl p-8 text-white min-h-[400px]">
            <h2 className="text-blue-400 font-bold uppercase text-xs mb-6">Calculated Amount</h2>
            {result.status === 'SUCCESS' ? (
              <div className="space-y-6">
                {Object.entries(result.amounts).map(([id, amt]) => (
                  <div key={id} className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/10">
                    <div>
                      <span className="block text-slate-400 text-xs font-bold uppercase">{id.toUpperCase()}</span>
                      <span className="text-3xl font-mono font-bold text-green-400">{amt.toFixed(2)} <small className="text-sm text-white opacity-60">kg/ha</small></span>
                    </div>
                  </div>
                ))}
                <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-center">
                    {['n', 'p', 'k'].map(nut => (
                        <div key={nut}>
                            <div className="text-[10px] uppercase text-slate-500 font-bold">{nut}</div>
                            <div className="font-bold">{result.supplied[nut as keyof typeof result.supplied].toFixed(1)} <span className="text-[10px]">kg</span></div>
                            {result.oversupply[nut as keyof typeof result.oversupply] > 0.5 && <div className="text-[10px] text-amber-500 mt-1">Excess: {result.oversupply[nut as keyof typeof result.oversupply].toFixed(1)}</div>}
                        </div>
                    ))}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 opacity-50"><AlertTriangle size={40} /><p className="mt-4">Infeasible Selection</p></div>
            )}
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 text-xs text-slate-600 leading-relaxed">
             <div className="flex items-center font-bold text-slate-800 mb-2"><Info size={14} className="mr-2" /> Methodology</div>
             This tool uses Linear Optimization (Simplex) to minimize total applied mass while satisfying requirements.
             <div className="mt-4 pt-4 border-t italic"><strong>Disclaimer:</strong> Not a soil-test substitute. Consult a professional.</div>
          </div>
        </div>
      </main>
    </div>
  );
}