import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { CheckIcon, ArrowLeftIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css';
import BottomNav from './BottomNav';

function VerifierEditEntry() {
  const location = useLocation();
  const navigate = useNavigate();
  const entry = location.state?.entry;

  const [quantity, setQuantity] = useState(entry?.quantity || '');

  if (!entry) {
    return (
      <div className="text-center p-7 pt-15">
        <p className="text-red-400 text-xl">Entry not found!</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-[#8B5CF6]">Back</button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Verifier Entry Updated!\nProduct: ${entry.product}\nNew Quantity: ${quantity} kg`);
    navigate(-1);
  };

  return (
    <>
      <div className="text-center p-7 pt-15">
        <div className="mb-4 max-w-lg mx-auto">
          <h2 className="text-2xl font-bold text-[#8B5CF6]">Edit Verifier Entry</h2>
          <div className="w-16" />
        </div>

        <div className="gatekeeper-box-wrapper p-4 pb-15 max-w-lg mx-auto">
          <div className="gatekeeper-box p-6 bg-[#2D2D3A] rounded-lg shadow-md">
            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-left mb-3 text-[#E0E0E0]">Product</label>
                <div className="text-left gatekeeper-input w-full bg-[#3A3A4A] text-[#E0E0E0] px-4 py-3 rounded-lg">
                  {entry.product}
                </div>
              </div>

              <div>
                <label className="block text-left mb-3 text-[#E0E0E0]">Quantity (kg)</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="gatekeeper-input w-full"
                  required
                  min="1"
                  autoFocus
                />
              </div>

              <button type="submit" className="cursor-pointer gatekeeper-btn w-full flex items-center justify-center py-3 text-lg font-medium">
                <CheckIcon className="h-6 w-6 mr-2" />
                Update Entry
              </button>
            </form>
          </div>
        </div>
      </div>

      <BottomNav role="verifier" />
    </>
  );
}

export default VerifierEditEntry;