import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { HomeIcon, FolderIcon, UsersIcon, DocumentTextIcon, UserCircleIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';
import './Sidebar.css';

function Sidebar({ role = 'admin' }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

 
  const menuItems = role === 'accountant'
    ? [
        { name: 'Dashboard', icon: HomeIcon, path: '/accountant/dashboard' },
        { name: 'Billing Detail',   icon: DocumentTextIcon, path: '/accountant/billing' },
        { name: 'Profile',   icon: UserCircleIcon, path: '/accountant/profile' },
      ]
    : [
        { name: 'Dashboard',  icon: HomeIcon, path: '/admin/dashboard' },
        { name: 'Categories', icon: FolderIcon, path: '/admin/categories' },
        { name: 'Parties',    icon: UsersIcon, path: '/admin/parties' },
      ];

  const handleLogout = () => {
    navigate('/');
    setIsOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <button
        className="md:hidden fixed top-4 right-4 z-50 text-[#E0E0E0] bg-[#8B5CF6] p-2 rounded-full shadow-md hover:bg-[#7C3AED] transition duration-200 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <XMarkIcon className="h-6 w-6 text-white" /> : <Bars3Icon className="h-6 w-6 text-white" />}
      </button>

      <aside
        className={`sidebar flex flex-col min-h-screen fixed md:static md:w-64 w-64 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0 z-40' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="flex items-center mb-8 mt-16 md:mt-0">
          <HomeIcon className="h-8 w-8 text-[#8B5CF6] mr-3" />
          <h2 className="text-lg font-bold text-[#E0E0E0]">
            {role === 'accountant' ? 'Accountant' : 'Admin'} Menu
          </h2>
        </div>
        <nav className="flex-1">
          <ul>
            {menuItems.map((item) => (
              <li key={item.name} className="mb-4">
                <button
                  onClick={() => {
                    navigate(item.path);
                    setIsOpen(false);
                  }}
                  className={`sidebar-btn flex items-center w-full text-left cursor-pointer ${
                    isActive(item.path) ? 'active' : ''
                  }`}
                >
                  <item.icon className="h-5 w-5 text-[#8B5CF6] mr-3 sidebar-icon" />
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <button
          onClick={handleLogout}
          className="sidebar-btn sidebar-logout-btn flex items-center cursor-pointer"
        >
          <span className="material-symbols-outlined text-[#8B5CF6] mr-3 sidebar-icon">logout</span>
          Logout
        </button>
      </aside>
    </>
  );
}

export default Sidebar;