import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { CheckIcon, ArrowLeftIcon } from '@heroicons/react/24/solid';

function AdminCategoriesEdit() {
  const location = useLocation();
  const navigate = useNavigate();
  const category = location.state?.category;

  const [name, setName] = useState(category?.name || '');
  const [price, setPrice] = useState(category?.price || '');

  if (!category) {
    return (
      <div className="p-6 text-center">
        <p className="text-red-400 text-xl">Category not found!</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-[#8B5CF6]">Back</button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Category Updated!\nName: ${name}\nPrice: $${price}`);
    navigate(-1);
  };

  return (
    <div className="flex justify-center">
      <div 
        className="w-full max-w-2xl mx-auto p-6 rounded-lg shadow-xl animate-fade-in"
        style={{
          background: 'linear-gradient(to bottom, #1C1C27, #2D2D3A)',
          border: '2px solid #8B5CF6',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
          transition: 'all 0.3s ease',
        }}
      >
       
        <div className="flex justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#8B5CF6]">Edit Category</h2>
          <div className="w-16" />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category Name */}
            <div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Category Name"
                required
                className="w-full px-4 py-3 bg-[#2D2D3A] text-[#E0E0E0] border border-[#8B5CF6] rounded-md transition focus:outline-none focus:border-[#7C3AED] focus:shadow-[0_0_8px_rgba(139,92,246,0.5)]"
                style={{ padding: '0.75rem 1rem' }}
                autoFocus
              />
            </div>

            {/* Price */}
            <div>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Price"
                required
                min="0"
                step="0.01"
                className="w-full px-4 py-3 bg-[#2D2D3A] text-[#E0E0E0] border border-[#8B5CF6] rounded-md transition focus:outline-none focus:border-[#7C3AED] focus:shadow-[0_0_8px_rgba(139,92,246,0.5)]"
                style={{ padding: '0.75rem 1rem' }}
              />
            </div>
          </div>

          <div className="flex justify-center gap-3 mt-6">
            <button
              type="submit"
              className="cursor-pointer flex items-center justify-center px-5 py-2 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-md font-medium transition hover:shadow-[0_0_12px_rgba(139,92,246,0.6)] hover:scale-105"
              style={{
                width: '140px',
                fontSize: '0.9rem'
              }}
            >
              <CheckIcon className="h-4 w-4 mr-1.5" />
              Update
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="cursor-pointer px-5 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md font-medium transition text-sm"
              style={{ 
                width: '140px',
                fontSize: '0.9rem'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminCategoriesEdit;