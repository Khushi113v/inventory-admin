import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckIcon } from '@heroicons/react/24/solid';
import './GatekeeperEntry.css';
import BottomNav from './BottomNav';

function VerifierEntry() {
  const [formData, setFormData] = useState({
    product: '',
    quantity: '',
  });

  const [currentStep, setCurrentStep] = useState(1);

  const navigate = useNavigate();

  const handleChange = (field, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Form submitted: ' + JSON.stringify(formData));
    setFormData({
      product: '',
      quantity: '',
    });
    setCurrentStep(1);
  };

  return (
    <>
      <div className='text-center p-7 pt-15'>
        <h2 className="text-3xl font-bold mb-4 text-[#8B5CF6]">Verifier Entry</h2>
        <div className="gatekeeper-box-wrapper p-4 pb-15">
          <div className="gatekeeper-box p-6 bg-[#2D2D3A] rounded-lg shadow-md">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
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
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

      <BottomNav role="verifier" />
    </>
  );
}

export default VerifierEntry;