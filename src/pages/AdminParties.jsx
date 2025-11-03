import { useState } from 'react';
import { PlusIcon } from '@heroicons/react/24/solid';
import './AdminParties.css';

function AdminParties() {
  const [parties, setParties] = useState([]);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newContactPersonName, setNewContactPersonName] = useState('');
  const [newGST, setNewGST] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newName && newPhone && newAddress && newEmail && newCity && newState && newContactPersonName && newGST) {
      setParties([
        ...parties,
        {
          id: parties.length + 1,
          name: newName,
          phone: newPhone,
          address: newAddress,
          email: newEmail,
          city: newCity,
          state: newState,
          contactperson: newContactPersonName,
          gst: newGST,
        },
      ]);
      setNewName('');
      setNewPhone('');
      setNewAddress('');
      setNewEmail('');
      setNewCity('');
      setNewState('');
      setNewContactPersonName('');
      setNewGST('');
    }
  };

  return (
    <div className="parties-container p-6 rounded-lg shadow-xl animate-fade-in">
      <h2 className="text-2xl font-bold mb-2 text-[#8B5CF6]">Manage Party</h2>
      <div className="form-container">
        <form onSubmit={handleSubmit} className="parties-form">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Party Name"
              className="parties-input"
            />
            <input
              type="tel"
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value)}
              placeholder="Phone Number"
              className="parties-input"
            />
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="Email"
              className="parties-input"
            />
            <input
              type="text"
              value={newAddress}
              onChange={(e) => setNewAddress(e.target.value)}
              placeholder="Address"
              className="parties-input"
            />
            <input
              type="text"
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
              placeholder="City"
              className="parties-input"
            />
            
            <input
              type="text"
              value={newState}
              onChange={(e) => setNewState(e.target.value)}
              placeholder="State"
              className="parties-input"
            />
            <input
              type="text"
              value={newContactPersonName}
              onChange={(e) => setNewContactPersonName(e.target.value)}
              placeholder="Contact Person Name"
              className="parties-input"
            />
            <input
              type="text"
              value={newGST}
              onChange={(e) => setNewGST(e.target.value)}
              placeholder="GST No."
              className="parties-input"
            />
          </div>
          <div className="flex justify-center">
            <button type="submit" className="parties-btn flex items-center justify-center cursor-pointer">
              <PlusIcon className="h-5 w-5 mr-2" />
              Add Party
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminParties;