import axios from "axios";
import store from "../redux/store";
import { setCredentials } from "../redux/authSlice";

const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = store.getState().auth.accessToken;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  res => res,
  async (err) => {
    if (err.response.status === 403) {
      const res = await api.get("/auth/refresh");
      store.dispatch(setCredentials({ accessToken: res.data.accessToken }));
      err.config.headers.Authorization = `Bearer ${res.data.accessToken}`;
      return api(err.config);
    }
    return Promise.reject(err);
  }
);

export default api;
