import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/login', form);
      
      // Save Token and Role
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
      localStorage.setItem('role', res.data.role); 

      alert("Login Successful!");
      navigate('/');
      window.location.reload(); // Refresh to update navbar
    } catch (err) {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="flex justify-center items-center h-[80vh]">
      <form onSubmit={handleLogin} className="bg-gray-800 p-8 rounded shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4 text-red-500">Login</h2>
        <input className="w-full p-2 mb-4 bg-gray-700 rounded" placeholder="Email" onChange={e => setForm({...form, email: e.target.value})}/>
        <input className="w-full p-2 mb-4 bg-gray-700 rounded" type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})}/>
        <button className="w-full bg-red-600 py-2 rounded font-bold">Sign In</button>
        <p className="mt-4 text-gray-400 text-sm">New? <Link to="/register" className="text-blue-400">Register</Link></p>
      </form>
    </div>
  );
};
export default Login;