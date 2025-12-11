// This automatically chooses localhost if you are running locally, 
// or the real URL if deployed.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default API_URL;