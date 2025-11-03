import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckIcon, HomeIcon, PlusIcon, ClockIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css';
import BottomNav from './BottomNav';

function GatekeeperEntry() {
  const [formData, setFormData] = useState({
    product: '',
    quantity: '',
    vehicleNo: '',
    driverName: '',
    driverMobile: '',
    receivingDate: '',
    chalanNo: '',
    billPhoto: null,
  });

  const [currentStep, setCurrentStep] = useState(1);

  const navigate = useNavigate();

  const handleChange = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      billPhoto: e.target.files[0],
    }));
  };

  const goToStep = (step) => {
    setCurrentStep(step);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form submitted: ' + JSON.stringify(formData));
    setFormData({
      product: '',
      quantity: '',
      vehicleNo: '',
      driverName: '',
      driverMobile: '',
      receivingDate: '',
      chalanNo: '',
      billPhoto: null,
    });
    setCurrentStep(1);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const menuItems = [
    { name: 'Home', icon: HomeIcon, path: '/gatekeeper/dashboard' },
    { name: 'New Entry', icon: PlusIcon, path: '/gatekeeper/entry' },
    { name: 'History', icon: ClockIcon, path: '/gatekeeper/history' },
    { name: 'Logout', icon: ArrowRightOnRectangleIcon, path: '/' },
  ];

  return (
    <>
      <div className='text-center p-7 pt-15'>
        <h2 className="text-3xl font-bold mb-4 text-[#8B5CF6]">Gatekeeper Entry</h2>
        <div className="mb-6">
          <div className="flex justify-center space-x-4">
            <div
              className={`step ${currentStep === 1 ? 'active' : ''}`}
              onClick={() => goToStep(1)}
            >
              Step 1: Entry
            </div>
            <div
              className={`step ${currentStep === 2 ? 'active' : ''}`}
              onClick={() => goToStep(2)}
            >
              Step 2: Truck Details
            </div>
          </div>
        </div>
        
        <div className="gatekeeper-box-wrapper p-4 pb-15">
          <div className="gatekeeper-box p-6 bg-[#2D2D3A] rounded-lg shadow-md">
           
            {currentStep === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); goToStep(2); }} className="flex flex-col gap-6">
                <div>
                  <label className="block text-left mb-3 text-[#E0E0E0]">Select Product</label>
                  <select
                    value={formData.product}
                    onChange={(e) => handleChange('product', e.target.value)}
                    className="gatekeeper-input w-full"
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
                    value={formData.quantity}
                    onChange={(e) => handleChange('quantity', e.target.value)}
                    placeholder="Enter quantity"
                    className="gatekeeper-input w-full"
                  />
                </div>
                <button
                  type="submit"
                  className="gatekeeper-btn flex items-center justify-center cursor-pointer mx-auto"
                  style={{ width: 'auto' }}
                >
                  <CheckIcon className="h-5 w-5 mr-2" />
                  Next
                </button>
              </form>
            )}
            
            {/* Show Step 2 form */}
            {currentStep === 2 && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label className="block text-left mb-3 text-[#E0E0E0]">Truck Vehicle No</label>
                  <input
                    type="text"
                    value={formData.vehicleNo}
                    onChange={(e) => handleChange('vehicleNo', e.target.value)}
                    placeholder="e.g., MH-12-AB-1234"
                    className="gatekeeper-input w-full"
                  />
                </div>

              <div>
                  <label className="block text-left mb-3 text-[#E0E0E0]">Receiving Date</label>
                  <input
                    type="date"
                    value={formData.receivingDate}
                    onChange={(e) => handleChange('receivingDate', e.target.value)}
                    className="gatekeeper-input w-full"
                  />
                </div>

                <div>
                  <label className="block text-left mb-3 text-[#E0E0E0]">Driver Name</label>
                  <input
                    type="text"
                    value={formData.driverName}
                    onChange={(e) => handleChange('driverName', e.target.value)}
                    placeholder="e.g., John Doe"
                    className="gatekeeper-input w-full"
                  />
                </div>
                <div>
                  <label className="block text-left mb-3 text-[#E0E0E0]">Driver Mobile No</label>
                  <input
                    type="tel"
                    value={formData.driverMobile}
                    onChange={(e) => handleChange('driverMobile', e.target.value)}
                    placeholder="e.g., 9876543210"
                    className="gatekeeper-input w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-left mb-3 text-[#E0E0E0]">Chalan No</label>
                  <input
                    type="text"
                    value={formData.chalanNo}
                    onChange={(e) => handleChange('chalanNo', e.target.value)}
                    placeholder="e.g., CHL-2025-001"
                    className="gatekeeper-input w-full"
                  />
                </div>
                <div>
                  <label className="block text-left mb-3 text-[#E0E0E0]">Upload Previous Bill Photo</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="gatekeeper-input w-full"
                  />
                </div>
                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={() => goToStep(1)}
                    className="gatekeeper-btn flex items-center justify-center cursor-pointer"
                    style={{ width: 'auto' }}
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="gatekeeper-btn flex items-center justify-center cursor-pointer"
                    style={{ width: 'auto' }}
                  >
                    <CheckIcon className="h-5 w-5 mr-2" />
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <BottomNav />
    </>
  );
}

export default GatekeeperEntry;