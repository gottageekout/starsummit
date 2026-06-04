import { useState } from 'react';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

export default function BiotechCalculators() {
  const [activeTab, setActiveTab] = useState<'molarity' | 'dilution' | 'rcf'>('molarity');

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col font-sans w-full">
      <div className="flex border-b border-slate-100 overflow-x-auto scrollbar-hide">
        {['molarity', 'dilution', 'rcf'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={cn(
              "flex-1 py-3 px-4 text-sm font-medium whitespace-nowrap transition-colors",
              activeTab === tab 
                ? "text-blue-700 border-b-2 border-blue-600 bg-blue-50/50" 
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
            )}
          >
            {tab === 'molarity' && 'Molarity'}
            {tab === 'dilution' && 'Dilution (C1V1)'}
            {tab === 'rcf' && 'RPM ↔ RCF'}
          </button>
        ))}
      </div>
      
      <div className="p-6">
        {activeTab === 'molarity' && <MolarityCalculator />}
        {activeTab === 'dilution' && <DilutionCalculator />}
        {activeTab === 'rcf' && <RcfCalculator />}
      </div>
    </div>
  );
}

function MolarityCalculator() {
  const [mass, setMass] = useState('');
  const [volume, setVolume] = useState('');
  const [mw, setMw] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const m = parseFloat(mass);
    const v = parseFloat(volume);
    const w = parseFloat(mw);
    if (!isNaN(m) && !isNaN(v) && !isNaN(w) && v > 0 && w > 0) {
      // Molarity (M) = mass (g) / [Volume (L) * MW (g/mol)]
      setResult(m / (v * w));
    } else {
      setResult(null);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Mass (g)</label>
        <input 
          type="number" 
          value={mass} 
          onChange={(e) => { setMass(e.target.value); setResult(null); }}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
          placeholder="e.g. 58.44"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Volume (L)</label>
        <input 
          type="number" 
          value={volume} 
          onChange={(e) => { setVolume(e.target.value); setResult(null); }}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
          placeholder="e.g. 1.0"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Molecular Weight (g/mol)</label>
        <input 
          type="number" 
          value={mw} 
          onChange={(e) => { setMw(e.target.value); setResult(null); }}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
          placeholder="e.g. 58.44 (NaCl)"
        />
      </div>
      
      <button 
        onClick={calculate}
        className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-lg hover:bg-blue-700 transition"
      >
        Calculate Molarity
      </button>

      {result !== null && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl text-center">
          <div className="text-sm text-blue-800 mb-1">Resulting Concentration</div>
          <div className="text-3xl font-bold text-blue-600 font-mono truncate">{result.toFixed(4)} M</div>
        </div>
      )}
    </div>
  );
}

function DilutionCalculator() {
  const [c1, setC1] = useState('');
  const [v1, setV1] = useState('');
  const [c2, setC2] = useState('');
  const [v2, setV2] = useState('');

  const calculate = () => {
    const vals = [parseFloat(c1), parseFloat(v1), parseFloat(c2), parseFloat(v2)];
    const numFilled = vals.filter(v => !isNaN(v)).length;
    
    if (numFilled === 3) {
      if (isNaN(vals[0])) setC1(((vals[2] * vals[3]) / vals[1]).toString());
      else if (isNaN(vals[1])) setV1(((vals[2] * vals[3]) / vals[0]).toString());
      else if (isNaN(vals[2])) setC2(((vals[0] * vals[1]) / vals[3]).toString());
      else if (isNaN(vals[3])) setV2(((vals[0] * vals[1]) / vals[2]).toString());
    }
  };

  const clear = () => { setC1(''); setV1(''); setC2(''); setV2(''); };

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-500 mb-2">Leave one field empty to calculate its value.</p>
      <div className="grid grid-cols-2 gap-4 relative">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">C1 (Stock)</label>
            <input type="number" value={c1} onChange={e => setC1(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">V1 (Volume)</label>
            <input type="number" value={v1} onChange={e => setV1(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800" />
          </div>
        </div>
        <div className="absolute inset-y-0 left-1/2 -ml-3 flex items-center justify-center font-bold text-slate-400">
           =
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">C2 (Final)</label>
            <input type="number" value={c2} onChange={e => setC2(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">V2 (Final)</label>
            <input type="number" value={v2} onChange={e => setV2(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800" />
          </div>
        </div>
      </div>
      
      <div className="flex space-x-2 pt-2">
        <button onClick={clear} className="px-4 py-2 bg-slate-100 text-slate-600 font-medium rounded-lg hover:bg-slate-200 transition">Clear</button>
        <button onClick={calculate} className="flex-1 bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition">Calculate Empty</button>
      </div>
    </div>
  );
}

function RcfCalculator() {
  const [rpm, setRpm] = useState('');
  const [rcf, setRcf] = useState('');
  const [radius, setRadius] = useState('100'); // Default 100mm = 10cm

  const calcRpmToRcf = () => {
    const r = parseFloat(rpm);
    const rad = parseFloat(radius);
    if (!isNaN(r) && !isNaN(rad)) {
      // rcf = 1.118 * r_mm * (rpm/1000)^2
      const g = 1.118 * rad * Math.pow(r / 1000, 2);
      setRcf(g.toFixed(1));
    }
  };

  const calcRcfToRpm = () => {
    const g = parseFloat(rcf);
    const rad = parseFloat(radius);
    if (!isNaN(g) && !isNaN(rad)) {
      // rpm = 1000 * sqrt(rcf / (1.118 * radius_mm))
      const r = 1000 * Math.sqrt(g / (1.118 * rad));
      setRpm(r.toFixed(0));
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Rotor Radius (mm)</label>
        <input 
          type="number" 
          value={radius} 
          onChange={(e) => setRadius(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
        />
      </div>
      
      <div className="flex items-end space-x-2">
         <div className="flex-1">
          <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Speed (RPM)</label>
          <input 
            type="number" 
            value={rpm} 
            onChange={(e) => setRpm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800"
          />
         </div>
         <button onClick={calcRpmToRcf} className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition" title="RPM to RCF">
           <ArrowRight size={18} />
         </button>
         <div className="flex-1">
          <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Force (g / RCF)</label>
          <input 
            type="number" 
            value={rcf} 
            onChange={(e) => setRcf(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800"
          />
         </div>
      </div>
      
      <button onClick={calcRcfToRpm} className="w-full py-2 bg-slate-100 text-slate-600 font-medium rounded-lg hover:bg-slate-200 transition text-sm">
        Convert RCF back to RPM
      </button>
    </div>
  );
}
