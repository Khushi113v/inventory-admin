import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { CheckIcon, ArrowLeftIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css';

function BillEdit() {
  const location = useLocation();
  const navigate = useNavigate();
  const bill = location.state?.bill;

  const [quantity, setQuantity] = useState(bill?.quantity || '');

  if (!bill) {
    return (
      <div className="text-center p-7 pt-15">
        <p className="text-red-400 text-xl">Bill not found!</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-[#8B5CF6]">
          Back
        </button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Bill Updated!\nProduct: ${bill.product}\nNew Quantity: ${quantity} kg`);
    navigate(-1);
  };

  const handleCancel = () => {
    navigate(-1); // Same as back
  };

  return (
    <>
      <div className="text-center pt-15">
        <div className="text-center mb-3 max-w-lg mx-auto">
          <h2 className="text-2xl font-bold text-[#8B5CF6]">Edit Bill</h2>
          <div className="w-16" /> 
        </div>

        <div className="gatekeeper-box-wrapper p-4 pb-15 max-w-lg mx-auto">
          <div className="gatekeeper-box p-6 bg-[#2D2D3A] rounded-lg shadow-md">
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Product - Readonly */}
              <div>
                <label className="block text-left mb-3 text-[#E0E0E0] font-medium">Product</label>
                <div className="text-left gatekeeper-input w-full bg-[#3A3A4A] text-[#E0E0E0] px-4 py-3 rounded-lg">
                  {bill.product}
                </div>
              </div>

              {/* Quantity - Editable */}
              <div>
                <label className="block text-left mb-3 text-[#E0E0E0] font-medium">Quantity (kg)</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  required
                  min="1"
                  className="gatekeeper-input w-full"
                  autoFocus
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 gatekeeper-btn flex items-center justify-center cursor-pointer py-3 text-sm font-medium"
                >
                  <CheckIcon className="h-5 w-5 mr-1" />
                  Update Bill
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 px-4 py-2 bg-gray-600 hover:bg-gray-700 cursor-pointer text-white rounded-lg text-sm font-medium transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default BillEdit;