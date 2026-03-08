import { useLocation } from 'react-router-dom';

const TopNavbar = () => {
  const location = useLocation();
  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard';
      case '/scanner': return 'URL Scanner & Analysis';
      case '/sandbox': return 'Sandbox IDE';
      case '/github': return 'GitHub Analyzer';
      default: return 'Workspace';
    }
  };

  return (
    <header className="h-16 flex-shrink-0 bg-dev-surface border-b border-dev-border flex items-center justify-between px-6 z-10 shadow-sm">
      <div className="text-lg font-semibold text-gray-200">
        {getPageTitle()}
      </div>
      <div className="flex items-center space-x-4">
        {/* Placeholder for header tools, user profile, or global search */}
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 transition-colors cursor-pointer ring-1 ring-slate-600">
          <span className="text-xs font-bold text-dev-accent">D</span>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
