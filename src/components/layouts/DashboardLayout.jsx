import { useLocation } from 'react-router-dom';
import Navbar from '../common/Navbar.jsx';
import Sidebar from '../common/Sidebar.jsx';

function DashboardLayout({ children }) {
  const location = useLocation();
  const path = location.pathname;

  // Detect role from URL
  const role = path.startsWith('/accountant') ? 'accountant' : 'admin';

  return (
    <div className="min-h-screen bg-[#1C1C27] flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar role={role} />
        <main className="flex-1 p-6 overflow-y-auto bg-[#2D2D3A]">
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;