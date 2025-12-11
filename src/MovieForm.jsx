import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const MovieForm = () => {
  const [movie, setMovie] = useState({ title: '', genre: '', description: '', poster_url: '', rating: '' });
  const navigate = useNavigate();
  const { id } = useParams(); 
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:5000/movies/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => setMovie(res.data));
    }
  }, [id, token]);

  const handleChange = (e) => setMovie({ ...movie, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) {
      await axios.put(`http://localhost:5000/movies/${id}`, movie, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Movie Updated!');
      navigate('/admin');
    }
  };

  return (
    <div className="flex justify-center items-center mt-10 p-4">
      <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded shadow-lg w-full max-w-lg text-white">
        <h2 className="text-2xl font-bold mb-6">Edit Movie</h2>
        <input name="title" value={movie.title} onChange={handleChange} className="w-full p-2 mb-4 bg-gray-700 rounded" placeholder="Title" />
        <textarea name="description" value={movie.description} onChange={handleChange} className="w-full p-2 mb-4 bg-gray-700 rounded h-24" placeholder="Description" />
        <input name="rating" value={movie.rating} onChange={handleChange} className="w-full p-2 mb-4 bg-gray-700 rounded" placeholder="Rating" />
        <button className="w-full bg-blue-600 py-2 rounded font-bold hover:bg-blue-700">Update</button>
      </form>
    </div>
  );
};
export default MovieForm;