import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';

const AppLayout = () => {
  return (
    <div className="flex h-screen bg-dev-bg text-gray-100 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNavbar />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-dev-bg p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
