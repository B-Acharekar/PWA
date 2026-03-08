import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApi } from '../../hooks/useApi';
import apiClient from '../../services/apiClient';

const GithubAnalyzer = () => {
  const [repoUrl, setRepoUrl] = useState('');
  const [formatError, setFormatError] = useState(null);
  
  const { data, error, isLoading, execute, reset } = useApi((owner, repo) => 
    apiClient.get(`/github/${owner}/${repo}`)
  );

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!repoUrl) return;
    setFormatError(null);
    reset();

    // Parse owner/repo from URL
    let owner, repo;
    try {
      const urlObj = new URL(repoUrl);
      const parts = urlObj.pathname.split('/').filter(p => p);
      if (parts.length < 2) throw new Error();
      owner = parts[0];
      repo = parts[1];
    } catch {
      // Fallback if they just type owner/repo
      const parts = repoUrl.split('/');
      if (parts.length === 2) {
        owner = parts[0];
        repo = parts[1];
      } else {
        setFormatError("Invalid format. Use https://github.com/owner/repo or owner/repo");
        return;
      }
    }

    execute(owner, repo);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <form onSubmit={handleAnalyze} className="flex gap-4 p-4 bg-dev-surface rounded-xl border border-dev-border shadow-md">
        <input
          type="text"
          required
          placeholder="https://github.com/owner/repo"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          className="flex-1 bg-dev-bg border border-dev-border text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-dev-accent"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-dev-accent text-slate-900 px-6 py-2 rounded-lg font-bold hover:bg-sky-300 disabled:opacity-50 transition-colors"
        >
          {isLoading ? 'Analyzing...' : 'Analyze Repo'}
        </button>
      </form>

      {(error || formatError) && <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl text-red-400">{error || formatError}</div>}

      {data && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-dev-surface rounded-xl border border-dev-border p-6 shadow-lg">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">{data.name}</h2>
              <p className="text-slate-400 max-w-xl">{data.description || 'No description provided.'}</p>
            </div>
            <a href={data.url} target="_blank" rel="noreferrer" className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 font-bold transition-colors">
              View on GitHub
            </a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
             <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center">
               <div className="text-sm font-semibold text-slate-400 uppercase tracking-wide">Stars</div>
               <div className="text-3xl font-bold text-yellow-400 mt-2">{data.stars}</div>
             </div>
             <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center">
               <div className="text-sm font-semibold text-slate-400 uppercase tracking-wide">Forks</div>
               <div className="text-3xl font-bold text-blue-400 mt-2">{data.forks}</div>
             </div>
             <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center col-span-2">
               <div className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-2">Languages</div>
               <div className="flex flex-wrap gap-2 justify-center">
                 {Object.keys(data.languages).length ? Object.keys(data.languages).map(lang => (
                   <span key={lang} className="bg-dev-bg text-xs px-3 py-1 rounded-full border border-dev-border text-sky-200">
                     {lang}
                   </span>
                 )) : <span className="text-slate-500 text-sm">None detected</span>}
               </div>
             </div>
          </div>

          <div>
             <h3 className="text-lg font-bold text-white mb-4 border-b border-dev-border pb-2">Dependencies (package.json)</h3>
             {data.dependencies && Object.keys(data.dependencies).length > 0 ? (
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                 {Object.entries(data.dependencies).map(([dep, ver]) => (
                   <div key={dep} className="bg-slate-800 px-3 py-2 rounded-lg border border-slate-700 flex flex-col overflow-hidden">
                     <span className="text-sm font-bold truncate text-white" title={dep}>{dep}</span>
                     <span className="text-xs text-slate-400 font-mono mt-1">{ver.replace(/[\^~]/, '')}</span>
                   </div>
                 ))}
               </div>
             ) : (
               <p className="text-slate-500 text-sm">No package.json found or no dependencies listed.</p>
             )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GithubAnalyzer;
