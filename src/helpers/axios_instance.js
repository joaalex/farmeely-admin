import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_LIVE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const getToken = async () => {
  const token =
    localStorage.getItem("adminToken") || sessionStorage.getItem("adminToken");
  return token;
};

api.interceptors.request.use(async (config) => {
  console.log("config", config);
  const token = await getToken();
  console.log(token, "token");
  if (token) {
    config.headers.authorization = `Bearer ${token}`;
    console.log(config.headers.authorization.split(" "));
  }
  return config;
});

export default api;
