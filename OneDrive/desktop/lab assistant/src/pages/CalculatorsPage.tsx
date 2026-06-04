import ScientificCalculator from '../components/ScientificCalculator';
import BiotechCalculators from '../components/BiotechCalculators';

export default function CalculatorsPage() {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto font-sans">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Calculators</h1>
        <p className="text-slate-500 mt-2">Tools and utilities for your research workflows.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-6 flex flex-col w-full">
          <div className="w-full">
            <h2 className="text-lg font-semibold text-slate-800 mb-4 px-1">Biotech Utilities</h2>
            <BiotechCalculators />
          </div>
        </div>
        
        <div className="space-y-6 flex flex-col w-full">
           <div className="w-full">
             <h2 className="text-lg font-semibold text-slate-800 mb-4 px-1">Scientific Calculator</h2>
             <ScientificCalculator />
           </div>
        </div>
      </div>
    </div>
  );
}
