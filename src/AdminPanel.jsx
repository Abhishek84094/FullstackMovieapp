import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaUser } from 'react-icons/fa';

const AdminPanel = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchAllMovies();
  }, []);

  const fetchAllMovies = async () => {
    const token = localStorage.getItem('token');
    try {
        const res = await axios.get('http://localhost:5000/admin/movies', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setMovies(res.data);
    } catch (err) {
        console.error("Error fetching movies", err);
    }
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem('token');
    if(window.confirm("Admin Action: Permanently delete this movie?")) {
        await axios.delete(`http://localhost:5000/movies/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        fetchAllMovies();
    }
  };

  return (
    <div className="container mx-auto p-6 text-white">
      <h1 className="text-3xl font-bold mb-6 text-red-500">Admin Panel (Global)</h1>
      <div className="overflow-x-auto bg-gray-800 rounded-lg">
        <table className="min-w-full text-sm text-left text-gray-400">
          <thead className="bg-gray-700 text-gray-200 uppercase">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3">Added By</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie) => (
              <tr key={movie.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                <td className="px-6 py-4">{movie.id}</td>
                <td className="px-6 py-4 font-bold text-white">{movie.title}</td>
                <td className="px-6 py-4 text-blue-400"><FaUser /> {movie.added_by}</td>
                <td className="px-6 py-4">
                   <Link to={`/edit/${movie.id}`} className="mr-4 text-green-400 hover:text-green-300"><FaEdit/></Link>
                   <button onClick={() => handleDelete(movie.id)} className="text-red-400 hover:text-red-300"><FaTrash/></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default AdminPanel;