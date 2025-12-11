import React, { useState } from 'react';
import axios from 'axios';
import { FaSearch, FaStar, FaPlus } from 'react-icons/fa';

const Home = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  
  // REPLACE WITH YOUR API KEY
  const API_KEY = "8265bd1679663a7ea12ac168da84d2e8&language=en-US"; 

  const searchMovies = async (e) => {
    e.preventDefault();
    if(!query) return;
    try {
      const res = await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`);
      setMovies(res.data.results);
    } catch (err) { console.error(err); }
  };

  const addToWatchlist = async (movie) => {
    const token = localStorage.getItem('token');
    if (!token) return alert("Please Login first!");

    const movieData = {
      title: movie.title,
      genre: "Mixed", // API doesn't give string genre easily
      description: movie.overview,
      poster_url: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750',
      rating: movie.vote_average
    };

    try {
      await axios.post('http://localhost:5000/movies', movieData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Added to Watchlist!");
    } catch (err) { alert("Error adding movie"); }
  };

  return (
    <div className="p-6 container mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4">Find Movies</h1>
        <form onSubmit={searchMovies} className="flex justify-center gap-2">
          <input className="p-3 w-full max-w-md rounded text-black" placeholder="Search..." value={query} onChange={e=>setQuery(e.target.value)} />
          <button className="bg-red-600 px-6 rounded font-bold"><FaSearch/></button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <div key={movie.id} className="bg-gray-800 rounded overflow-hidden shadow-lg">
            <img src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750'} className="w-full h-80 object-cover"/>
            <div className="p-4">
              <h3 className="font-bold truncate">{movie.title}</h3>
              <div className="flex justify-between items-center mt-2">
                <span className="text-yellow-400 flex items-center gap-1"><FaStar/> {movie.vote_average}</span>
                <button onClick={() => addToWatchlist(movie)} className="bg-blue-600 px-3 py-1 rounded text-sm flex items-center gap-1"><FaPlus/> Add</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Home;