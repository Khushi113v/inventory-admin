import { FolderIcon, CheckCircleIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid';
import './AdminDashboard.css';

const stats = {
  gatekeeper: { total: 50, pending: 5 },
  verifier: { total: 50 },
  accountant: { total: 50, amount: 0 },
};

const data = {
  gatekeeper: [
    { product: 'Chai', quantity: 50 },
    { product: 'Biscuit', quantity: 30 },
    { product: 'Sweets', quantity: 40 },
  ],
  verifier: [
    { product: 'Chai', quantity: 48 },
    { product: 'Biscuit', quantity: 28 },
  ],
  accountant: [
    { product: 'Chai', quantity: 48 },
    { product: 'Sweets', quantity: 38 },
  ],
};

function AdminDashboard() {
  return (
    <div className="dashboard-container p-6 animate-fade-in">
      <h2 className="text-2xl font-bold mb-8 text-[#8B5CF6] text-center">Admin Dashboard</h2>

      {/* Stats Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Gatekeeper */}
        <div className="dashboard-card p-6 rounded-lg shadow-xl bg-[#2D2D3A]">
          <div className="flex items-center mb-4">
            <FolderIcon className="h-8 w-8 text-[#8B5CF6] mr-3" />
            <h3 className="text-xl font-semibold text-[#E0E0E0]">Gatekeeper</h3>
          </div>
          <p className="text-[#E0E0E0] mb-2">Total Entries: {stats.gatekeeper.total}</p>
          <p className="text-[#E0E0E0]">Pending: {stats.gatekeeper.pending}</p>
        </div>

        {/* Verifier */}
        <div className="dashboard-card p-6 rounded-lg shadow-xl bg-[#2D2D3A]">
          <div className="flex items-center mb-4">
            <CheckCircleIcon className="h-8 w-8 text-[#8B5CF6] mr-3" />
            <h3 className="text-xl font-semibold text-[#E0E0E0]">Verifier</h3>
          </div>
          <p className="text-[#E0E0E0]">Total Verifications: {stats.verifier.total}</p>
        </div>

        {/* Accountant */}
        <div className="dashboard-card p-6 rounded-lg shadow-xl bg-[#2D2D3A]">
          <div className="flex items-center mb-4">
            <CurrencyDollarIcon className="h-8 w-8 text-[#8B5CF6] mr-3" />
            <h3 className="text-xl font-semibold text-[#E0E0E0]">Accountant</h3>
          </div>
          <p className="text-[#E0E0E0] mb-2">Total Transactions: {stats.accountant.total}</p>
          <p className="text-[#E0E0E0]">Total Amount: ${stats.accountant.amount}</p>
        </div>
      </div>

      {/* Table with 3 Columns */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#2D2D3A] rounded-lg shadow-md">
          <thead>
            <tr className="bg-[#3A3A4A] text-[#E0E0E0]">
              <th className="py-4 px-6 text-left text-md font-bold border-r border-[#4A4A5A]">Gatekeeper</th>
              <th className="py-4 px-6 text-left text-md font-bold border-r border-[#4A4A5A]">Verifier</th>
              <th className="py-4 px-6 text-left text-md font-bold">Accountant</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: Math.max(data.gatekeeper.length, data.verifier.length, data.accountant.length) }).map((_, index) => (
              <tr key={index} className="border-t border-[#4A4A5A] hover:bg-[#3A3A4A] transition">
                {/* Gatekeeper */}
                <td className="py-3 px-6 text-sm text-[#E0E0E0] border-r border-[#4A4A5A]">
                  {data.gatekeeper[index] ? (
                    <div>
                      <span className="font-medium">{data.gatekeeper[index].product}</span>
                      <span className="ml-2 text-[#A0A0A0]">- {data.gatekeeper[index].quantity} kg</span>
                    </div>
                  ) : (
                    <span className="text-[#555]">-</span>
                  )}
                </td>

                {/* Verifier */}
                <td className="py-3 px-6 text-sm text-[#E0E0E0] border-r border-[#4A4A5A]">
                  {data.verifier[index] ? (
                    <div>
                      <span className="font-medium">{data.verifier[index].product}</span>
                      <span className="ml-2 text-[#A0A0A0]">- {data.verifier[index].quantity} kg</span>
                    </div>
                  ) : (
                    <span className="text-[#555]">-</span>
                  )}
                </td>

                {/* Accountant */}
                <td className="py-3 px-6 text-sm text-[#E0E0E0]">
                  {data.accountant[index] ? (
                    <div>
                      <span className="font-medium">{data.accountant[index].product}</span>
                      <span className="ml-2 text-[#A0A0A0]">- {data.accountant[index].quantity} kg</span>
                    </div>
                  ) : (
                    <span className="text-[#555]">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;