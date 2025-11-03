import { useNavigate } from 'react-router-dom';
// import { HomeIcon, PlusIcon, ClockIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css';
import BottomNav from './BottomNav';

const dummyBill = {
  invoiceNo: 'INV-2025-1016',
  date: '16-Oct-2025',
  party: {
    name: 'Party A',
    phone: '123-456-7890',
    address: '123 Main St, New York, NY',
    email: 'party@example.com',
  },
  terms: 'Due on Receipt',
  paymentStatus: 'Pending',
  items: [
    { name: 'Item A', qty: 200, unit: 'kg', price: 10, amount: 2000 },
    { name: 'Item B', qty: 150, unit: 'kg', price: 12, amount: 1800 },
    { name: 'Item C', qty: 170, unit: 'kg', price: 15, amount: 2550 },
  ],
  subtotal: 6350,
  tax: 5,
  gst: 635,
  discount: 0,
  total: 6985,
};

function GatekeeperHistory() {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <>
      <div className='text-center p-7 pt-15'>
        <h2 className="text-3xl font-bold mb-4 text-[#8B5CF6]">Gatekeeper History</h2>
        <div className='flex justify-center'>
        <div className="bill-box-wrapper p-2 w-md">
          <div className="text-left bill-box p-3 bg-white text-black rounded-lg shadow-md print-layout">
            
              <div className="bill-header mb-2">
                <h1 className="text-lg font-bold">INVOICE</h1>
                <p>No: {dummyBill.invoiceNo}</p>
                <p>Date: {dummyBill.date}</p>
              </div>
              <div className="bill-party mb-2">
                <p><strong>From:</strong> {dummyBill.party.name}</p>
                <p>Ph: {dummyBill.party.phone}</p>
                <p>Address: {dummyBill.party.address}</p>
                <p>Email: {dummyBill.party.email}</p>
              </div>
              <div className="bill-terms mb-2 border-t-gray-400">
                <p>Terms: {dummyBill.terms}</p>
                <p>Status: {dummyBill.paymentStatus}</p>
              </div>
              <table className="bill-table w-full mb-2">
                <thead>
                  <tr>
                    <th className="text-left text-xs">Item</th>
                    <th className="text-left text-xs">Qty</th>
                    <th className="text-left text-xs">Price</th>
                    <th className="text-left text-xs">Amt</th>
                  </tr>
                </thead>
                <tbody>
                  {dummyBill.items.map((item, index) => (
                    <tr key={index}>
                      <td className="text-xs">{item.name}</td>
                      <td className="text-xs">{item.qty} {item.unit}</td>
                      <td className="text-xs">${item.price}</td>
                      <td className="text-xs">${item.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="bill-footer text-right">
                <p className="text-xs">Subtotal: ${dummyBill.subtotal}</p>
                <p className="text-xs">Tax ({dummyBill.tax}%): ${(dummyBill.subtotal * (dummyBill.tax / 100)).toFixed(2)}</p>
                <p className="text-xs">GST: ${dummyBill.gst}</p>
                <p className="text-xs">Disc: ${dummyBill.discount}</p>
                <p className="text-xs font-bold">Total: ${dummyBill.total}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </>
  );
}

export default GatekeeperHistory;