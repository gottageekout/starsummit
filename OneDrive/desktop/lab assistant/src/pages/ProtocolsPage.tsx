import { useState, useEffect } from 'react';
import { Protocol } from '../types';
import { mockProtocols } from '../data/mockData';
import { CheckCircle2, ChevronLeft, Search, AlertCircle, Clock } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

export default function ProtocolsPage() {
  const [activeProtocolId, setActiveProtocolId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [recentProtocols, setRecentProtocols] = useLocalStorage<string[]>('recent_protocols', []);

  const handleOpenProtocol = (id: string) => {
    setActiveProtocolId(id);
    setRecentProtocols(prev => {
      const filtered = prev.filter(p => p !== id);
      return [id, ...filtered].slice(0, 5); // Keep top 5 latest
    });
  };

  if (activeProtocolId) {
    const protocol = mockProtocols.find(p => p.id === activeProtocolId);
    if (!protocol) return <div>Protocol not found</div>;
    return <ActiveProtocolView protocol={protocol} onBack={() => setActiveProtocolId(null)} />;
  }

  const filteredProtocols = mockProtocols.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 md:p-8 max-w-5xl mx-auto h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Protocol Library</h1>
        <p className="text-slate-500 mt-2">Browse and execute curated standard operating procedures.</p>
      </div>

      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
          placeholder="Search protocols by name or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProtocols.map(protocol => (
          <div 
            key={protocol.id} 
            className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow cursor-pointer flex flex-col"
            onClick={() => handleOpenProtocol(protocol.id)}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                {protocol.category}
              </span>
              <span className="text-xs text-slate-400">
                {protocol.steps.length} steps
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1 leading-tight">{protocol.title}</h3>
            <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">{protocol.description}</p>
            
            <div className="flex items-center text-xs text-slate-400 justify-between mt-auto pt-4 border-t border-slate-100">
               <span>Curated by {protocol.authorName}</span>
               <span>{format(protocol.updatedAt, 'MMM d, yyyy')}</span>
            </div>
          </div>
        ))}
        {filteredProtocols.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500">
            No protocols found matching "{searchQuery}"
          </div>
        )}
      </div>
    </div>
  );
}

function ActiveProtocolView({ protocol, onBack }: { protocol: Protocol, onBack: () => void }) {
  // Use protocol ID to isolate state for different protocols
  const [completedSteps, setCompletedSteps] = useLocalStorage<number[]>(`protocol_${protocol.id}_completed_steps`, []);
  const [activeExperiments, setActiveExperiments] = useLocalStorage<string[]>('active_experiments', []);
  
  const currentStepNum = Math.min((completedSteps.length > 0 ? Math.max(...completedSteps) + 1 : 1), protocol.steps.length);
  
  // Ensure this protocol is marked as active if it's not completed and has some progress
  useEffect(() => {
    if (completedSteps.length > 0 && completedSteps.length < protocol.steps.length) {
      if (!activeExperiments.includes(protocol.id)) {
        setActiveExperiments(prev => [...prev, protocol.id]);
      }
    } else if (completedSteps.length === protocol.steps.length) {
      if (activeExperiments.includes(protocol.id)) {
        setActiveExperiments(prev => prev.filter(id => id !== protocol.id));
      }
    }
  }, [completedSteps, protocol.id, activeExperiments, setActiveExperiments]);

  const toggleStep = (stepNumber: number) => {
    if (completedSteps.includes(stepNumber)) {
      setCompletedSteps(completedSteps.filter(s => s !== stepNumber));
    } else {
      setCompletedSteps([...completedSteps, stepNumber]);
    }
  };

  const currentStep = protocol.steps.find(s => s.stepNumber === currentStepNum);
  const progressPercentage = (completedSteps.length / protocol.steps.length) * 100;

  return (
    <div className="flex flex-col h-full bg-slate-50 w-full relative">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shrink-0">
        <div className="flex items-center">
          <button onClick={onBack} className="mr-4 p-2 -ml-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors">
            <ChevronLeft size={20} />
          </button>
          <div>
            <div className="text-xs text-slate-400 font-medium tracking-wide uppercase">{protocol.category}</div>
            <h2 className="text-lg font-bold text-slate-800 leading-tight">{protocol.title}</h2>
          </div>
        </div>
        <div className="hidden sm:flex items-center space-x-4">
           <div className="text-sm font-medium text-slate-600 flex items-center">
             <div className="w-32 bg-slate-100 rounded-full h-2 mr-3 overflow-hidden">
                <div className="bg-blue-500 h-2 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
             </div>
             {completedSteps.length} / {protocol.steps.length} Steps
           </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 overflow-hidden p-6">
        <div className="max-w-7xl mx-auto h-full grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left: Procedure */}
          <section className="lg:col-span-7 xl:col-span-8 bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden shadow-sm h-full max-h-full">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
               <h3 className="font-semibold text-slate-800">Procedure</h3>
               {completedSteps.length === protocol.steps.length && (
                 <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded-md flex items-center shadow-sm">
                   <CheckCircle2 size={14} className="mr-1" />
                   COMPLETED
                 </span>
               )}
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {protocol.steps.map((step) => {
                const isCompleted = completedSteps.includes(step.stepNumber);
                const isActive = currentStepNum === step.stepNumber;
                
                return (
                  <div 
                    key={step.stepNumber}
                    className={cn(
                      "p-4 rounded-xl border transition-all duration-200 relative",
                      isActive ? "border-blue-300 bg-blue-50 shadow-sm" : 
                      isCompleted ? "border-slate-100 bg-slate-50/50 opacity-60" : 
                      "border-slate-200 bg-white"
                    )}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-r-full"></div>
                    )}
                    
                    <div className="flex gap-4">
                      <div className="shrink-0 mt-0.5">
                        <button 
                          onClick={() => toggleStep(step.stepNumber)}
                          className={cn(
                            "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                            isCompleted ? "bg-green-500 border-green-500 text-white" : 
                            isActive ? "border-blue-500 text-blue-500 hover:bg-blue-50" : 
                            "border-slate-300 text-transparent hover:border-slate-400"
                          )}
                        >
                          <CheckCircle2 size={16} />
                        </button>
                      </div>
                      
                      <div className="flex-1">
                        <h4 className={cn("text-sm font-bold mb-1", isActive ? "text-blue-900" : isCompleted ? "text-slate-500 line-through" : "text-slate-800")}>
                          Step {step.stepNumber}
                        </h4>
                        <p className={cn("text-sm leading-relaxed", isActive ? "text-blue-800" : "text-slate-600")}>
                          {step.instruction}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Right: Tools & Notes */}
          <aside className="lg:col-span-5 xl:col-span-4 flex flex-col space-y-6 h-full pb-8 lg:pb-0 overflow-y-auto lg:overflow-hidden lg:pr-2">
            
            {/* Troubleshooting Section */}
            {protocol.troubleshooting && protocol.troubleshooting.length > 0 && (
              <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-5 shadow-sm shrink-0">
                <h3 className="font-semibold text-amber-900 mb-4 text-sm flex items-center">
                  <AlertCircle size={16} className="mr-2" />
                  Troubleshooting Guide
                </h3>
                <div className="space-y-4">
                  {protocol.troubleshooting.map((t, i) => (
                    <div key={i} className="text-sm">
                      <h4 className="font-bold text-amber-900 leading-tight mb-1">{t.problem}</h4>
                      <p className="text-amber-800 mb-0.5"><span className="font-semibold opacity-80">Cause:</span> {t.reason}</p>
                      <p className="text-amber-800"><span className="font-semibold opacity-80">Fix:</span> {t.solution}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Materials List */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm shrink-0">
              <h3 className="font-semibold text-slate-800 mb-3 text-sm">Required Materials</h3>
              <ul className="space-y-2">
                {protocol.materials.map((mat, i) => (
                  <li key={i} className="text-sm text-slate-600 flex items-start">
                    <span className="text-blue-500 mr-2 mt-0.5">•</span>
                    {mat}
                  </li>
                ))}
              </ul>
            </div>
            
          </aside>
        </div>
      </div>
    </div>
  );
}


