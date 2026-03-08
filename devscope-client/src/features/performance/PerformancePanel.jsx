import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useApi } from '../../hooks/useApi';
import apiClient from '../../services/apiClient';

const PerformancePanel = () => {
  const [url, setUrl] = useState('');
  
  const { data, error, isLoading, execute } = useApi((payload) => 
    apiClient.post('/performance', payload)
  );

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!url) return;
    execute({ url });
  };

  const chartData = data ? [
    { name: 'Perf Score', value: data.score, fill: data.score > 89 ? '#4ade80' : data.score > 49 ? '#facc15' : '#f87171' }
  ] : [];

  return (
    <div className="space-y-6">
      <form onSubmit={handleAnalyze} className="flex gap-4 p-4 bg-dev-surface rounded-xl border border-dev-border shadow-md">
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
          {isLoading ? 'Analyzing...' : 'Audit Performance'}
        </button>
      </form>

      {error && <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400">{error}</div>}

      {data && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-dev-surface p-6 rounded-xl border border-dev-border flex flex-col items-center justify-center">
            <h3 className="text-xl font-bold mb-6 text-slate-300">Lighthouse Score</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis domain={[0, 100]} stroke="#94a3b8" />
                  <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', borderRadius: '8px' }} />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-dev-surface p-6 rounded-xl border border-dev-border">
             <h3 className="text-xl font-bold mb-4 text-slate-300">Metrics</h3>
             <ul className="space-y-4">
                <li className="flex justify-between items-center p-3 bg-slate-800 rounded-lg">
                  <span className="text-slate-400 font-semibold">First Contentful Paint (FCP)</span>
                  <span className="text-white text-lg font-mono">{data.fcp}</span>
                </li>
                <li className="flex justify-between items-center p-3 bg-slate-800 rounded-lg">
                  <span className="text-slate-400 font-semibold">Largest Contentful Paint (LCP)</span>
                  <span className="text-white text-lg font-mono">{data.lcp}</span>
                </li>
                <li className="flex justify-between items-center p-3 bg-slate-800 rounded-lg">
                  <span className="text-slate-400 font-semibold">Time to Interactive (TTI)</span>
                  <span className="text-white text-lg font-mono">{data.tti}</span>
                </li>
             </ul>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default PerformancePanel;
