import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/register', form);
      alert("Registration Successful!");
      navigate('/login');
    } catch (err) {
      alert("Error registering user.");
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form onSubmit={handleRegister} className="bg-gray-800 p-8 rounded shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4 text-green-500">Register</h2>
        <input className="w-full p-2 mb-4 bg-gray-700 rounded" placeholder="Username" onChange={e => setForm({...form, username: e.target.value})}/>
        <input className="w-full p-2 mb-4 bg-gray-700 rounded" placeholder="Email" onChange={e => setForm({...form, email: e.target.value})}/>
        <input className="w-full p-2 mb-4 bg-gray-700 rounded" type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})}/>
        <button className="w-full bg-green-600 py-2 rounded font-bold">Sign Up</button>
        <p className="mt-4 text-gray-400 text-sm">Have account? <Link to="/login" className="text-blue-400">Login</Link></p>
      </form>
    </div>
  );
};
export default Register;