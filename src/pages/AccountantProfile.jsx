import { useState } from 'react';
import { CheckIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css';

const initialData = {
  name: 'Ravi Kumar',
  email: 'ravi.accountant@company.com',
  mobile: '9876543210',
  role: 'Accountant',
  joinedDate: '2024-01-15',
  totalBillsProcessed: 150,
  pendingBills: 15,
};

function AccountantProfile() {
  const [formData, setFormData] = useState({
    name: initialData.name,
    email: initialData.email,
    mobile: initialData.mobile,
  });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Profile Updated!\nName: ${formData.name}\nEmail: ${formData.email}\nMobile: ${formData.mobile}`);
  };

  return (
    <>
      <div className="text-center pt-5">
        <h2 className="text-3xl font-bold mb-6 text-[#8B5CF6]">My Profile</h2>

        <div className="gatekeeper-box-wrapper pb-15 max-w-md mx-auto">
          <div className="gatekeeper-box p-6 bg-[#2D2D3A] rounded-lg shadow-md">

            {/* Avatar + Name + Role */}
            <div className="flex flex-col items-center mb-6">
              <div className="bg-[#8B5CF6] text-white rounded-full w-20 h-20 flex items-center justify-center text-3xl font-bold mb-3">
                {formData.name.charAt(0)}
              </div>
              <h3 className="text-xl font-semibold text-[#E0E0E0]">{formData.name}</h3>
              <p className="text-[#A0A0A0]">{initialData.role}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6 text-center text-sm">
              <div className="p-3 bg-[#3A3A4A] rounded-lg">
                <p className="text-[#A0A0A0]">Total</p>
                <p className="text-xl font-bold text-[#E0E0E0]">{initialData.totalBillsProcessed}</p>
              </div>
              <div className="p-3 bg-[#3A3A4A] rounded-lg">
                <p className="text-[#A0A0A0]">Pending</p>
                <p className="text-xl font-bold text-yellow-400">{initialData.pendingBills}</p>
              </div>
              <div className="p-3 bg-[#3A3A4A] rounded-lg">
                <p className="text-[#A0A0A0]">Joined</p>
                <p className="text-sm font-medium text-[#E0E0E0]">{initialData.joinedDate}</p>
              </div>
            </div>

            {/* Editable Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-left mb-2 text-[#E0E0E0] font-medium">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  required
                  className="gatekeeper-input w-full"
                />
              </div>

              <div>
                <label className="block text-left mb-2 text-[#E0E0E0] font-medium">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  required
                  className="gatekeeper-input w-full"
                />
              </div>

              <div>
                <label className="block text-left mb-2 text-[#E0E0E0] font-medium">Mobile</label>
                <input
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) => handleChange('mobile', e.target.value)}
                  required
                  pattern="[0-9]{10}"
                  className="gatekeeper-input w-full"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="gatekeeper-btn w-full flex items-center justify-center cursor-pointer py-3 text-lg font-medium mt-6"
              >
                <CheckIcon className="h-6 w-6 mr-2" />
                Update Profile
              </button>
            </form>

          </div>
        </div>
      </div>
    </>
  );
}

export default AccountantProfile;