import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusIcon } from '@heroicons/react/24/solid';
import './AdminCategories.css';

const dummyCategories = [
  { id: 1, name: 'Category A', price: 100 },
  { id: 2, name: 'Category B', price: 150 },
  { id: 3, name: 'Category C', price: 200 },
];

function AdminCategories() {
  const [categories, setCategories] = useState(dummyCategories);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newName && newPrice) {
      setCategories([
        ...categories,
        {
          id: categories.length + 1,
          name: newName,
          price: parseFloat(newPrice),
        },
      ]);
      setNewName('');
      setNewPrice('');
    }
  };

  const handleEdit = (category) => {
    navigate('/admin/categories/edit', { state: { category } });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategories(categories.filter((cat) => cat.id !== id));
    }
  };

  return (
    <div className="categories-container p-6 rounded-lg shadow-md animate-fade-in">
      <h2 className="text-2xl font-bold mb-4 text-[#8B5CF6]">Manage Categories</h2>

      <form onSubmit={handleSubmit} className="categories-form mb-12">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Category Name"
            className="categories-input flex-1"
          />
          <input
            type="number"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            placeholder="Price"
            className="categories-input flex-1"
          />
          <button type="submit" className="categories-btn flex items-center cursor-pointer">
            <PlusIcon className="h-5 w-5 mr-2" />
            Add Category
          </button>
        </div>
      </form>

      <div className="overflow-x-auto">
        <table className="categories-table w-full text-left">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td>{cat.id}</td>
                <td>{cat.name}</td>
                <td>${cat.price}</td>
                <td className="py-3">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => handleEdit(cat)}
                      className="cursor-pointer flex items-center justify-center w-9 h-9 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-lg transition shadow-md"
                      title="Edit"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => handleDelete(cat.id)}
                      className="cursor-pointer flex items-center justify-center w-9 h-9 bg-red-600 hover:bg-red-700 text-white rounded-lg transition shadow-md"
                      title="Delete"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminCategories;