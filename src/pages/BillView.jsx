import { useLocation, useNavigate } from 'react-router-dom';
import { CheckIcon, XMarkIcon, PencilIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css';

function BillView() {
  const location = useLocation();
  const navigate = useNavigate();
  const bill = location.state?.bill;

  if (!bill) {
    return (
      <div className="text-center p-7 pt-15">
        <p className="text-red-400 text-xl">Bill not found!</p>
      </div>
    );
  }

  const handleEdit = () => {
    navigate('/accountant/bill-edit', { state: { bill } });
  };

  const handleAccept = () => {
    alert(`Bill Accepted!\nProduct: ${bill.product}\nQuantity: ${bill.quantity} kg`);
  };

  const handleReject = () => {
    alert(`Bill Rejected!\nProduct: ${bill.product}\nQuantity: ${bill.quantity} kg`);
  };

  return (
    <>
      <div className="text-center p-7 pt-15">
        <h2 className="text-3xl font-bold mb-4 text-[#8B5CF6]">View Bill</h2>

        <div className="gatekeeper-box-wrapper p-4 pb-15 max-w-lg mx-auto">
          <div className="gatekeeper-box p-6 bg-[#2D2D3A] rounded-lg shadow-md">

            <div className="mb-6">
              <label className="block text-left mb-3 text-[#E0E0E0]">Product</label>
              <div className="text-left gatekeeper-input w-full bg-[#3A3A4A] text-[#E0E0E0] px-4 py-3 rounded-lg">
                {bill.product}
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-left mb-3 text-[#E0E0E0]">Quantity (kg)</label>
              <div className="text-left gatekeeper-input w-full bg-[#3A3A4A] text-[#E0E0E0] px-4 py-3 rounded-lg">
                {bill.quantity}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={handleEdit}
                className="cursor-pointer flex items-center gap-1.5 px-4 py-2 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-md text-sm font-medium transition whitespace-nowrap"
              >
                <PencilIcon className="h-4 w-4" />
                Edit
              </button>

              <button
                onClick={handleAccept}
                className="cursor-pointer flex items-center gap-1.5 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-md text-sm font-medium transition whitespace-nowrap"
              >
                <CheckIcon className="h-4 w-4" />
                Accept Bill
              </button>

              <button
                onClick={handleReject}
                className="cursor-pointer flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md text-sm font-medium transition whitespace-nowrap"
              >
                <XMarkIcon className="h-4 w-4" />
                Reject Bill
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BillView;