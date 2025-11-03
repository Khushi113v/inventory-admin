import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css';
import BottomNav from './BottomNav';

const dummyGatekeeperEntries = [
  { id: 1, product: 'Chai', quantity: 50, vehicleNo: 'MH-12-AB-1234', driverName: 'Ram Singh', driverMobile: '9876543210', receivingDate: '2025-10-23', chalanNo: 'CHL-001' },
  { id: 2, product: 'Biscuit', quantity: 30, vehicleNo: 'DL-01-AC-5678', driverName: 'Shyam Kumar', driverMobile: '8765432109', receivingDate: '2025-10-22', chalanNo: 'CHL-002' },
];

function GatekeeperEntries() {
  const [entries, setEntries] = useState(dummyGatekeeperEntries);
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this entry?')) return;

    try {
      const response = await fetch(`/api/gatekeeper-entries/${id}`, { method: 'DELETE' });
      if (response.ok) {
        alert(`Entry ${id} deleted`);
      } else {
        alert('Failed to delete');
      }
    } catch (error) {
      alert('Network error');
    }
  };

  const handleEdit = (entry) => {
    navigate('/gatekeeper/entries/edit', { state: { entry } });
  };

  return (
    <>
      <div className="p-6 pt-20 animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 text-[#8B5CF6] text-center">Gatekeeper Entries</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full bg-[#2D2D3A] rounded-lg shadow-md">
            <thead>
              <tr className="bg-[#3A3A4A] text-[#E0E0E0]">
                <th className="py-3 px-4 text-left text-sm font-semibold">S.No</th>
                <th className="py-3 px-4 text-left text-sm font-semibold">Product</th>
                <th className="py-3 px-4 text-left text-sm font-semibold">Quantity (kg)</th>
                <th className="py-3 px-4 text-left text-sm font-semibold">Vehicle No</th>
                <th className="py-3 px-4 text-left text-sm font-semibold">Driver</th>
                <th className="py-3 px-4 text-left text-sm font-semibold">Mobile</th>
                <th className="py-3 px-4 text-left text-sm font-semibold">Date</th>
                <th className="py-3 px-4 text-left text-sm font-semibold">Chalan No</th>
                <th className="py-3 px-4 text-center text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {entries.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-6 text-[#A0A0A0]">No entries found</td>
                </tr>
              ) : (
                entries.map((entry, index) => (
                  <tr key={entry.id} className="border-t border-[#4A4A5A] hover:bg-[#3A3A4A] transition">
                    <td className="py-3 px-4 text-sm text-[#E0E0E0]">{index + 1}</td>
                    <td className="py-3 px-4 text-sm text-[#E0E0E0] font-medium">{entry.product}</td>
                    <td className="py-3 px-4 text-sm text-[#E0E0E0]">{entry.quantity}</td>
                    <td className="py-3 px-4 text-sm text-[#E0E0E0]">{entry.vehicleNo}</td>
                    <td className="py-3 px-4 text-sm text-[#E0E0E0]">{entry.driverName}</td>
                    <td className="py-3 px-4 text-sm text-[#E0E0E0]">{entry.driverMobile}</td>
                    <td className="py-3 px-4 text-sm text-[#E0E0E0]">{entry.receivingDate}</td>
                    <td className="py-3 px-4 text-sm text-[#E0E0E0]">{entry.chalanNo}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(entry)}
                          className="cursor-pointer p-2 bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-md transition"
                          title="Edit"
                        >
                          <PencilIcon className="h-4 w-4 text-white" />
                        </button>
                        <button
                          onClick={() => handleDelete(entry.id)}
                          className="cursor-pointer p-2 bg-red-600 hover:bg-red-700 rounded-md transition"
                          title="Delete"
                        >
                          <TrashIcon className="h-4 w-4 text-white" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <BottomNav role="gatekeeper" />
    </>
  );
}

export default GatekeeperEntries;