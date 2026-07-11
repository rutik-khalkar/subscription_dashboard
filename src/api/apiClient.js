import axios from "axios";

const apiClient = axios.create({
  baseURL:
    " https://e79f-2409-40c2-1295-e232-3191-c706-9d44-1100.ngrok-free.app/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token automatically to every protected request
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");

  if (token) {
    config.headers.token = token;
  }

  return config;
});

// Optional: log the user out when token is invalid/expired
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("authToken");
      window.location.href = "/";
    }

    return Promise.reject(error);
  }
);

export default apiClient;
