import { useNavigate, useLocation } from 'react-router-dom';
import { UserCircleIcon } from '@heroicons/react/24/solid';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Detect role from URL
  const role = location.pathname.startsWith('/accountant') ? 'accountant' : 'admin';
  const title = role === 'accountant' ? 'Accountant Dashboard' : 'Admin Dashboard';

  return (
    <header className="navbar shadow-md p-4 flex items-center justify-between sticky top-0 z-10 animate-fade-in">
      <div className="flex items-center">
        <UserCircleIcon className="h-8 w-8 text-[#8B5CF6] mr-3" />
        <h1 className="text-xl font-semibold text-[#E0E0E0]">{title}</h1>
      </div>
      <button
        onClick={() => navigate('/')}
        className="navbar-btn hidden md:flex items-center cursor-pointer"
      >
        <span className="material-symbols-outlined text-[#8B5CF6] mr-2 sidebar-icon">logout</span>
        Logout
      </button>
    </header>
  );
}

export default Navbar;