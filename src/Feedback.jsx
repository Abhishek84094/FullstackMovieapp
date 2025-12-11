import React, { useState, useEffect } from 'react';

const Feedback = () => {
  const [formData, setFormData] = useState({ name: '', email: '', movie: '', rating: '' });
  const [location, setLocation] = useState('Fetching location...');

  // Geolocation API
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`Lat: ${position.coords.latitude}, Long: ${position.coords.longitude}`);
        },
        () => setLocation('Location access denied')
      );
    } else {
      setLocation('Geolocation not supported');
    }
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email.includes('@') || formData.rating < 1 || formData.rating > 10) {
      alert("Please enter valid details.");
      return;
    }
    console.log("Feedback Submitted:", formData); // Log to console as per instructions
    alert(`Feedback Submitted! Your location: ${location}`);
  };

  return (
    <div className="container mx-auto mt-10 p-5 max-w-md bg-white shadow-lg rounded">
      <h2 className="text-2xl font-bold mb-4">Submit Review</h2>
      <p className="text-sm text-gray-500 mb-4">User Location: {location}</p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" onChange={handleChange} placeholder="Your Name" className="w-full p-2 border rounded" required />
        <input name="email" type="email" onChange={handleChange} placeholder="Email" className="w-full p-2 border rounded" required />
        <input name="movie" onChange={handleChange} placeholder="Movie Title" className="w-full p-2 border rounded" required />
        <input name="rating" type="number" min="1" max="10" onChange={handleChange} placeholder="Rating (1-10)" className="w-full p-2 border rounded" required />
        
        <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700">Submit Review</button>
      </form>
    </div>
  );
};

export default Feedback;