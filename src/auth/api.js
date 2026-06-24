// Inside Final-year-project-new/src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api/", // Replace `port` with your backend port number
});

export default api;
