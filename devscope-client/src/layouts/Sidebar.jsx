import { NavLink } from 'react-router-dom';

const navItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'URL Scanner', path: '/scanner' },
  { name: 'Sandbox IDE', path: '/sandbox' },
  { name: 'GitHub Analyzer', path: '/github' },
];

const Sidebar = () => {
  return (
    <div className="w-64 flex-shrink-0 bg-dev-surface flex flex-col border-r border-dev-border">
      <div className="h-16 flex justify-center items-center border-b border-dev-border px-6">
        <h1 className="text-xl font-bold bg-gradient-to-r from-dev-accent to-purple-400 bg-clip-text text-transparent tracking-wide">
          DevScope
        </h1>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  isActive
                    ? 'bg-dev-bg text-dev-accent shadow-sm ring-1 ring-dev-border'
                    : 'text-gray-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <span className="truncate">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="p-4 border-t border-dev-border">
        <div className="text-xs text-center text-slate-500">
          DevScope by Deepmind v1.0
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
