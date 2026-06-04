/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { BookOpen, Calculator, Clock, Plus, TestTube2, Beaker, X } from 'lucide-react';
import { cn } from './lib/utils';
import { useState, useEffect } from 'react';
import CalculatorsPage from './pages/CalculatorsPage';
import ScientificCalculator from './components/ScientificCalculator';
import ProtocolsPage from './pages/ProtocolsPage';
import { mockProtocols } from './data/mockData';
import { useLocalStorage } from './hooks/useLocalStorage';

// Placeholder Pages
function Dashboard() {
  const [recentProtocols] = useLocalStorage<string[]>('recent_protocols', []);
  const [activeExperiments] = useLocalStorage<string[]>('active_experiments', []);

  const recentList = recentProtocols.map(id => mockProtocols.find(p => p.id === id)).filter(Boolean);
  const activeList = activeExperiments.map(id => mockProtocols.find(p => p.id === id)).filter(Boolean);

  return (
    <div className="p-6 md:p-8">
      <h1 className="text-2xl font-semibold text-slate-800 mb-6">Welcome to BioLab Central</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <BookOpen size={20} />
            </div>
            <h2 className="text-lg font-medium text-slate-800">Recent Protocols</h2>
          </div>
          {recentList.length > 0 ? (
            <div className="space-y-3">
              {recentList.map((p: any) => (
                <Link to="/protocols" key={`recent-${p.id}`} className="block p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition">
                  <div className="text-xs font-semibold text-blue-600 mb-0.5">{p.category}</div>
                  <div className="font-medium text-slate-800 text-sm leading-snug">{p.title}</div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-slate-500 text-sm">You haven't viewed any protocols recently.</p>
          )}
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <Clock size={20} />
            </div>
            <h2 className="text-lg font-medium text-slate-800">Active Experiments</h2>
          </div>
          {activeList.length > 0 ? (
            <div className="space-y-3">
              {activeList.map((p: any) => (
                <Link to="/protocols" key={`active-${p.id}`} className="block p-3 rounded-lg border border-amber-100 bg-amber-50/50 hover:bg-amber-50 transition">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-xs font-semibold text-amber-700 mb-0.5">In Progress</div>
                      <div className="font-medium text-slate-800 text-sm leading-snug">{p.title}</div>
                    </div>
                    <div className="w-2 h-2 bg-amber-500 rounded-full mt-1.5 animate-pulse"></div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
             <p className="text-slate-500 text-sm">No active recorded experiments.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showGlobalCalc, setShowGlobalCalc] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <TestTube2 size={24} /> },
    { name: 'Protocols', path: '/protocols', icon: <BookOpen size={24} /> },
    { name: 'Calculators', path: '/calculators', icon: <Calculator size={24} /> },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 z-10">
        <div className="p-6 flex flex-col border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <Beaker size={24} />
            </div>
            <span className="text-xl font-bold text-blue-600 tracking-tight">BioLab</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200",
                  isActive 
                    ? "bg-blue-50 text-blue-700 font-medium" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
        
        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center space-x-3 px-4 py-2 cursor-pointer hover:bg-slate-50 rounded-xl transition">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              B
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-slate-800">Student Name</span>
              <span className="text-xs text-slate-500">Biotech Dept</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200 z-10">
           <div className="flex items-center space-x-2">
              <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                <Beaker size={20} />
              </div>
              <span className="text-lg font-bold text-blue-600">BioLab</span>
           </div>
        </header>

        <div className="flex-1 overflow-y-auto pb-20 md:pb-0 relative font-sans">
          {children}
        </div>

        {/* Global Floating Calculator Button */}
        {location.pathname !== '/calculators' && (
          <div className="absolute bottom-24 md:bottom-8 right-6 z-30">
            <button
              onClick={() => setShowGlobalCalc(!showGlobalCalc)}
              className={cn(
                "p-4 rounded-full shadow-lg transition-transform",
                showGlobalCalc ? "bg-slate-800 text-white rotate-45" : "bg-blue-600 hover:bg-blue-700 text-white"
              )}
            >
              {showGlobalCalc ? <Plus size={24} /> : <Calculator size={24} />}
            </button>
            
            {showGlobalCalc && (
              <div className="absolute bottom-16 right-0 mb-4 animate-in fade-in slide-in-from-bottom-5">
                <ScientificCalculator />
              </div>
            )}
          </div>
        )}

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around p-2 pb-safe z-40">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setShowGlobalCalc(false)}
                className={cn(
                  "flex flex-col items-center justify-center w-16 h-14 rounded-2xl transition-colors",
                  isActive ? "text-blue-600 relative" : "text-slate-400"
                )}
              >
                <div className={cn(
                  "p-1.5 rounded-xl transition-all duration-200",
                  isActive && "bg-blue-50"
                  )}>
                  {item.icon}
                </div>
                <span className="text-[10px] mt-1 font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/protocols" element={<ProtocolsPage />} />
          <Route path="/calculators" element={<CalculatorsPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

