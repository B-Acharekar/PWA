import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApi } from '../../hooks/useApi';
import apiClient from '../../services/apiClient';

const URLScanner = () => {
  const [url, setUrl] = useState('');
  
  // Custom hook usage
  const { data, error, isLoading, execute } = useApi((payload) => 
    apiClient.post('/scan', payload)
  );

  const handleScan = async (e) => {
    e.preventDefault();
    if (!url) return;
    execute({ url });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleScan} className="flex gap-4 p-4 bg-dev-surface rounded-xl border border-dev-border shadow-md">
        <input
          type="url"
          required
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 bg-dev-bg border border-dev-border text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-dev-accent"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-dev-accent text-slate-900 px-6 py-2 rounded-lg font-bold hover:bg-sky-300 disabled:opacity-50 transition-colors"
        >
          {isLoading ? 'Scanning...' : 'Scan URL'}
        </button>
      </form>

      {error && (
        <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400">
          {error}
        </div>
      )}

      {data && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-dev-surface rounded-xl border border-dev-border overflow-hidden shadow-lg"
        >
          <div className="bg-slate-800 p-4 border-b border-dev-border flex items-center justify-between">
            <h3 className="font-bold text-lg">{data.title || 'No Title Found'}</h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-700 pb-2">SEO Overview</h4>
              {data.seo && (
                  <ul className="space-y-3">
                    <li className="flex justify-between items-center bg-dev-bg p-3 rounded-lg border border-dev-border">
                        <span className="text-slate-400 text-sm">H1 Tags</span>
                        <span className="font-mono text-dev-accent">{data.seo.h1Count}</span>
                    </li>
                    <li className="flex flex-col bg-dev-bg p-3 rounded-lg border border-dev-border">
                        <span className="text-slate-400 text-sm mb-1">Description</span>
                        <span className="text-sm truncate" title={data.seo.description}>{data.seo.description || 'Missing'}</span>
                    </li>
                    <li className="flex flex-col bg-dev-bg p-3 rounded-lg border border-dev-border">
                        <span className="text-slate-400 text-sm mb-1">Canonical Link</span>
                        <span className="text-sm truncate text-sky-300" title={data.seo.canonical}>{data.seo.canonical || 'None detected'}</span>
                    </li>
                  </ul>
              )}
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-700 pb-2">Asset Analysis</h4>
              {data.assets && (
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(data.assets).map(([key, count]) => (
                        <div key={key} className="bg-dev-bg p-3 rounded-lg border border-dev-border flex flex-col items-center">
                            <span className="text-slate-400 text-xs uppercase font-bold">{key}</span>
                            <span className="text-xl font-mono text-white mt-1">{count}</span>
                        </div>
                    ))}
                  </div>
              )}
            </div>

            <div className="col-span-1 md:col-span-2 space-y-4 mt-2">
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-widest border-b border-slate-700 pb-2">Detected Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {data.technologies && data.technologies.length > 0 ? data.technologies.map((tech, idx) => (
                    <span key={idx} className="bg-dev-bg border border-dev-border px-3 py-1 rounded-full text-sm text-sky-200 shadow-sm">{tech}</span>
                )) : <span className="text-slate-500 italic text-sm">No distinct technologies resolved</span>}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default URLScanner;
