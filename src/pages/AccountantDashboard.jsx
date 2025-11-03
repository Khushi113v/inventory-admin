import { useNavigate } from 'react-router-dom';
import { FolderIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css';

function AccountantDashboard() {
  const navigate = useNavigate();

  const stats = {
    pending: 15,
  };

  return (
    <>
      <div className="p-6 animate-fade-in">
        <h2 className="text-3xl font-bold mb-8 text-[#8B5CF6] text-center">Accountant Dashboard</h2>

        {/* Single Card - Centered, Same Size */}
        <div className="flex justify-center">
          <button
            onClick={() => navigate('/accountant/billing?status=pending')}
            className="dashboard-card p-6 rounded-lg bg-[#2D2D3A] shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1 cursor-pointer w-full max-w-xs"
          >
            <div className="flex items-center justify-center mb-4">
              <FolderIcon className="h-10 w-10 text-yellow-500 mr-3" />
              <h3 className="text-xl font-semibold text-[#E0E0E0]">Total Pending Bills</h3>
            </div>
            <p className="text-[#E0E0E0] text-4xl font-bold text-center">{stats.pending}</p>
          </button>
        </div>
      </div>
    </>
  );
}

export default AccountantDashboard;