import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaGlobe, FaDatabase, FaSignOutAlt, FaUser } from 'react-icons/fa';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const username = localStorage.getItem('username');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
    window.location.reload();
  };

  return (
    <nav className="bg-black text-white p-4 sticky top-0 z-50 border-b border-gray-800">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-red-600">MovieMania</Link>
        <div className="flex items-center space-x-6">
          <Link to="/" className="flex items-center gap-2 hover:text-red-500"><FaGlobe /> Search</Link>
          
          {token ? (
            <>
              {/* Only show Admin Panel if role is admin */}
              {role === 'admin' && (
                <Link to="/admin" className="text-yellow-400 border border-yellow-400 px-3 py-1 rounded font-bold hover:bg-yellow-400 hover:text-black">
                  Admin Panel
                </Link>
              )}

              <Link to="/my-list" className="flex items-center gap-2 text-green-400 hover:text-green-300">
                 <FaDatabase /> My Watchlist
              </Link>
              
              <div className="flex items-center gap-4 border-l border-gray-700 pl-4">
                <span className="text-gray-400 text-sm"><FaUser className="inline"/> {username}</span>
                <button onClick={handleLogout} className="text-red-500 hover:text-red-400"><FaSignOutAlt /></button>
              </div>
            </>
          ) : (
            <Link to="/login" className="bg-red-600 px-4 py-2 rounded hover:bg-red-700">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;