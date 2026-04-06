import axios from 'axios';

const API = axios.create({
  // This checks for the Vercel Environment Variable first.
  // If it's not found (like during local development), it falls back to localhost.
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

export default API;