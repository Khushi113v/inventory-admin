import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { CheckIcon, ArrowLeftIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css';
import BottomNav from './BottomNav';

function EntriesListEdit() {
  const location = useLocation();
  const navigate = useNavigate();
  const entry = location.state?.entry;

  const [product, setProduct] = useState(entry?.product || '');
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
    alert(`Entry Updated!\nProduct: ${product}\nQuantity: ${quantity} kg`);
    navigate(-1);
  };

  return (
    <>
      <div className="text-center pt-15 pb-10">
        <div className="mb-4 max-w-lg mx-auto">
          <h2 className="text-2xl font-bold text-[#8B5CF6]">Edit Gatekeeper Entry</h2>
          <div className="w-16" />
        </div>

        <div className="gatekeeper-box-wrapper p-4 pb-15 max-w-lg mx-auto">
          <div className="gatekeeper-box p-6 bg-[#2D2D3A] rounded-lg shadow-md">
            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-left mb-3 text-[#E0E0E0]">Select Product</label>
                <select
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="gatekeeper-input w-full"
                  required
                >
                  <option value="">Select Product</option>
                  <option value="Chai">Chai</option>
                  <option value="Biscuit">Biscuit</option>
                  <option value="Sweets">Sweets</option>
                </select>
              </div>

              <div>
                <label className="block text-left mb-3 text-[#E0E0E0]">Enter Actual Quantity (kg)</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="Enter quantity"
                  className="gatekeeper-input w-full"
                  required
                  min="1"
                />
              </div>

              {entry.role === 'gatekeeper' && (
                <>
                  <div>
                    <label className="block text-left mb-3 text-[#E0E0E0]">Truck Vehicle No</label>
                    <div className="text-left gatekeeper-input w-full bg-[#3A3A4A] text-[#A0A0A0] px-4 py-3 rounded-lg">
                      {entry.vehicleNo}
                    </div>
                  </div>

                  <div>
                    <label className="block text-left mb-3 text-[#E0E0E0]">Driver Name</label>
                    <div className="text-left gatekeeper-input w-full bg-[#3A3A4A] text-[#A0A0A0] px-4 py-3 rounded-lg">
                      {entry.driverName}
                    </div>
                  </div>

                  <div>
                    <label className="block text-left mb-3 text-[#E0E0E0]">Driver Mobile No</label>
                    <div className="text-left gatekeeper-input w-full bg-[#3A3A4A] text-[#A0A0A0] px-4 py-3 rounded-lg">
                      {entry.driverMobile}
                    </div>
                  </div>

                  <div>
                    <label className="block text-left mb-3 text-[#E0E0E0]">Receiving Date</label>
                    <div className="text-left gatekeeper-input w-full bg-[#3A3A4A] text-[#A0A0A0] px-4 py-3 rounded-lg">
                      {entry.receivingDate}
                    </div>
                  </div>

                  <div>
                    <label className="block text-left mb-3 text-[#E0E0E0]">Chalan No</label>
                    <div className="text-left gatekeeper-input w-full bg-[#3A3A4A] text-[#A0A0A0] px-4 py-3 rounded-lg">
                      {entry.chalanNo}
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                className="gatekeeper-btn w-full flex items-center justify-center cursor-pointer py-3 text-lg font-medium"
              >
                <CheckIcon className="h-6 w-6 mr-2" />
                Update Entry
              </button>
            </form>
          </div>
        </div>
      </div>

      <BottomNav />
    </>
  );
}

export default EntriesListEdit;