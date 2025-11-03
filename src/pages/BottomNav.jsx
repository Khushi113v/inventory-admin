import { useNavigate } from 'react-router-dom';
import { HomeIcon, PlusIcon, ClockIcon, DocumentTextIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/solid';

function BottomNav({ role = 'gatekeeper' }) {
  const navigate = useNavigate();

  const basePath = role === 'verifier' ? '/verifier' : '/gatekeeper';

  const menuItems = [
    { name: 'Home', icon: HomeIcon, path: `${basePath}/dashboard` },
    { name: 'Entries', icon: DocumentTextIcon, path: `${basePath}/entries` },
    { name: 'New Entry', icon: PlusIcon, path: `${basePath}/entry` },
    { name: 'History', icon: ClockIcon, path: `${basePath}/history` },
    { name: 'Logout', icon: ArrowRightOnRectangleIcon, path: '/' },
  ];

  return (
    <div className="bottom-nav fixed bottom-0 left-0 w-full bg-[#2D2D3A] border-t-2 border-[#8B5CF6] shadow-lg z-50">
      <div className="flex justify-around items-center h-16">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center text-[#E0E0E0] hover:text-white transition-colors duration-200"
          >
            <item.icon className="h-6 w-6 mb-1 cursor-pointer" />
            <span className="text-xs cursor-pointer">{item.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default BottomNav;