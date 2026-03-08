import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApi } from '../../hooks/useApi';
import apiClient from '../../services/apiClient';

const SecurityPanel = () => {
  const [url, setUrl] = useState('');
  
  const { data, error, isLoading, execute } = useApi((payload) => 
    apiClient.post('/security', payload)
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
          {isLoading ? 'Scanning...' : 'Check Security'}
        </button>
      </form>

      {error && <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400">{error}</div>}

      {data && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-dev-surface rounded-xl border border-dev-border p-6 shadow-lg">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            HTTPS Status:
            <span className={data.https ? 'text-green-400' : 'text-red-400'}>
               {data.https ? 'Enabled' : 'Disabled (Warning!)'}
            </span>
          </h3>
          <div className="space-y-3 mt-6">
            <h4 className="text-slate-400 font-semibold mb-2 uppercase text-sm tracking-wider">Security Headers Detected</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.httpsOptions.map((header, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-slate-800 rounded-lg border border-slate-700">
                  <span className="font-mono text-sm break-all">{header.name}</span>
                  <span className={header.present ? 'text-green-400 font-bold bg-green-400/10 px-3 py-1 rounded-full text-xs' : 'text-red-400 font-bold bg-red-400/10 px-3 py-1 rounded-full text-xs'}>
                     {header.present ? 'Present' : 'Missing'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SecurityPanel;
