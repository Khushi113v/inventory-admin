import { useSearchParams, useNavigate } from 'react-router-dom';
import { EyeIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css';

const dummyBills = [
  { id: 1, product: 'Chai', quantity: 50, status: 'Pending', date: '2025-10-23' },
  { id: 2, product: 'Biscuit', quantity: 30, status: 'Pending', date: '2025-10-22' },
  { id: 3, product: 'Sweets', quantity: 40, status: 'Pending', date: '2025-10-21' },
];

function AccountantBilling() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const status = searchParams.get('status') || 'pending';

  const filteredBills = dummyBills.filter(bill => bill.status.toLowerCase() === status);

  const handleViewBill = (bill) => {
    navigate('/accountant/bill-view', { state: { bill } });
  };

  return (
    <>
      <div className="p-6 animate-fade-in">
        <button
          onClick={() => navigate(-1)}
          className="cursor-pointer mb-6 text-[#8B5CF6] hover:text-white flex items-center"
        >
          Back to Dashboard
        </button>

        <h2 className="text-3xl font-bold mb-6 text-[#8B5CF6] text-center">
          {status.charAt(0).toUpperCase() + status.slice(1)} Bills
        </h2>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-[#2D2D3A] rounded-lg shadow-md">
            <thead>
              <tr className="bg-[#3A3A4A] text-[#E0E0E0]">
                <th className="py-3 px-4 text-left text-sm font-semibold">Sr No</th>
                <th className="py-3 px-4 text-left text-sm font-semibold">Product</th>
                <th className="py-3 px-4 text-left text-sm font-semibold">Quantity</th>
                <th className="py-3 px-4 text-left text-sm font-semibold">Status</th>
                <th className="py-3 px-4 text-left text-sm font-semibold">Date</th>
                <th className="py-3 px-4 text-center text-sm font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBills.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-[#A0A0A0]">
                    No {status} bills found
                  </td>
                </tr>
              ) : (
                filteredBills.map((bill, index) => (
                  <tr key={bill.id} className="border-t border-[#4A4A5A] hover:bg-[#3A3A4A] transition">
                    <td className="py-3 px-4 text-sm text-[#E0E0E0]">{index + 1}</td>
                    <td className="py-3 px-4 text-sm text-[#E0E0E0] font-medium">{bill.product}</td>
                    <td className="py-3 px-4 text-sm text-[#E0E0E0]">{bill.quantity} kg</td>
                    <td className="py-3 px-4 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        bill.status === 'Pending' ? 'bg-yellow-900 text-yellow-300' :
                        bill.status === 'Accepted' ? 'bg-green-900 text-green-300' :
                        'bg-red-900 text-red-300'
                      }`}>
                        {bill.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#E0E0E0]">{bill.date}</td>
                    <td className="py-3 px-4 text-center flex justify-center">
                      <button
                        onClick={() => handleViewBill(bill)}
                        className="cursor-pointer flex items-center gap-2 px-3 py-1 bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md transition text-white text-sm"
                      >
                        <EyeIcon className="h-4 w-4" />
                        View Bill
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default AccountantBilling;