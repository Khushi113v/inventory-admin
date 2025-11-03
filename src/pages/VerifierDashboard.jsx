import { useNavigate } from 'react-router-dom';
import { FolderIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css'; 
import BottomNav from './BottomNav';

function VerifierDashboard() {
  const navigate = useNavigate();

const handleViewEntries = () => {
  navigate('/verifier/entries');
};

  return (
    <>
      <div className="p-5 pt-15 animate-fade-in flex justify-center min-h-[calc(100vh-80px)]">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-8 text-[#8B5CF6] text-center">Verifier Dashboard</h2>
          
          <button
            onClick={handleViewEntries}
            className="dashboard-card p-3 rounded-lg bg-[#2D2D3A] max-w-md mx-auto w-full hover:bg-[#3A3A4A] transition transform hover:scale-105 cursor-pointer shadow-lg hover:shadow-xl"
          >
            <div className="flex items-center justify-center mb-5">
              <FolderIcon className="h-10 w-10 text-[#8B5CF6] mr-4" />
              <h3 className="text-2xl font-semibold text-[#E0E0E0]">Total Pending Entries</h3>
            </div>
            <p className="text-[#E0E0E0] text-3xl font-bold mb-4">50</p>
          </button>
        </div>
      </div>

      <BottomNav role="verifier" />
    </>
  );
}

export default VerifierDashboard;