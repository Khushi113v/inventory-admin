import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircleIcon, LockClosedIcon } from '@heroicons/react/24/solid';
import './LoginPage.css';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate('/admin/dashboard');
    } else {
      alert('Please enter email and password');
    }
  };

  return (
    <div className="min-h-screen p-4 bg-[#1C1C27] flex items-center justify-center">
      <div className="login-card p-7 rounded-lg shadow-xl max-w-md w-full animate-fade-in">
        <h2 className="text-3xl font-bold mb-6 text-center text-[#E0E0E0]">Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-2 flex items-center text-[#E0E0E0]">
              <UserCircleIcon className="h-5 w-5 text-[#8B5CF6] mr-2" />
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="login-input w-full px-4 py-2"
              placeholder="admin@example.com"
            />
          </div>
          <div className="mb-6">
            <label className="block mb-2 flex items-center text-[#E0E0E0]">
              <LockClosedIcon className="h-5 w-5 text-[#8B5CF6] mr-2" />
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input w-full px-4 py-2"
              placeholder="********"
            />
          </div>
          <div className="flex justify-center mb-4">
            <button type="submit" className="login-btn btn cursor-pointer">
              Login
            </button>
          </div>
          <div className="text-center">
            <a href="#" className="text-[#8B5CF6] hover:text-[#7C3AED] transition duration-200 cursor-pointer">
              Forgot Password?
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;