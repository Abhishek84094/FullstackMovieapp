import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrash, FaStar } from 'react-icons/fa';

const MyList = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetchMyMovies();
  }, []);

  const fetchMyMovies = async () => {
    const token = localStorage.getItem('token');
    if(token) {
        const res = await axios.get('http://localhost:5000/movies', {
            headers: { Authorization: `Bearer ${token}` }
        });
        setMovies(res.data);
    }
  };

  const removeMovie = async (id) => {
    const token = localStorage.getItem('token');
    if(window.confirm("Delete this movie?")) {
        await axios.delete(`http://localhost:5000/movies/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        fetchMyMovies();
    }
  };

  return (
    <div className="p-6 container mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-green-500">My Watchlist</h1>
      {movies.length === 0 ? <p>No movies saved yet.</p> : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {movies.map((movie) => (
            <div key={movie.id} className="bg-gray-800 rounded overflow-hidden shadow-lg">
                <img src={movie.poster_url} className="w-full h-80 object-cover"/>
                <div className="p-4">
                <h3 className="font-bold truncate">{movie.title}</h3>
                <div className="flex justify-between items-center mt-2">
                    <span className="text-yellow-400 flex items-center gap-1"><FaStar/> {movie.rating}</span>
                    <button onClick={() => removeMovie(movie.id)} className="text-red-500 text-sm flex items-center gap-1"><FaTrash/> Remove</button>
                </div>
                </div>
            </div>
            ))}
        </div>
      )}
    </div>
  );
};
export default MyList;