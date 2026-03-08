import { useState } from 'react';
import URLScanner from '../features/scanner/URLScanner';
import PerformancePanel from '../features/performance/PerformancePanel';
import SecurityPanel from '../features/security/SecurityPanel';

const ScannerPage = () => {
  const [activeTab, setActiveTab] = useState('scan');
  
  return (
    <div className="max-w-6xl mx-auto flex flex-col h-full space-y-4">
      <div className="flex border-b border-dev-border pb-px overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('scan')}
          className={`px-6 py-2 pb-3 font-semibold text-sm transition-colors whitespace-nowrap ${activeTab === 'scan' ? 'text-dev-accent border-b-2 border-dev-accent' : 'text-slate-400 hover:text-slate-200'}`}
        >
          General Scan
        </button>
        <button
          onClick={() => setActiveTab('perf')}
          className={`px-6 py-2 pb-3 font-semibold text-sm transition-colors whitespace-nowrap ${activeTab === 'perf' ? 'text-dev-accent border-b-2 border-dev-accent' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Performance (Lighthouse)
        </button>
        <button
          onClick={() => setActiveTab('sec')}
          className={`px-6 py-2 pb-3 font-semibold text-sm transition-colors whitespace-nowrap ${activeTab === 'sec' ? 'text-dev-accent border-b-2 border-dev-accent' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Security Headers
        </button>
      </div>
      
      <div className="flex-1 overflow-auto rounded-xl">
        {activeTab === 'scan' && <URLScanner />}
        {activeTab === 'perf' && <PerformancePanel />}
        {activeTab === 'sec' && <SecurityPanel />}
      </div>
    </div>
  );
};

export default ScannerPage;
