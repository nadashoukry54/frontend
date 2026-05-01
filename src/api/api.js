import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // your backend
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token automatically to (before) every request
// without it each components add the token manually with each request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
api.interceptors.response.use(
  (response) => {
    //  If request is successful, just return it
    return response;
  },
  (error) => {
    //  If error happens
    console.error("GLOBAL API ERROR:", error.response?.data || error.message);
    //Network error
    if (!error.response) {
      alert("Network error. Please check your connection.");
    }
    // If unauthorized (token expired / invalid)
    if (error.response && error.response.status === 401) {
      // remove token
      localStorage.removeItem("token");

      // redirect to login
      window.location.href = "/";
    }

    //  handle forbidden
    if (error.response && error.response.status === 403) {
      alert("You don't have permission to access this!");
    }

    //  server error
    if (error.response && error.response.status === 500) {
      alert("Server error, please try again later");
    }

    return Promise.reject(error);
  },
);

export default api;
