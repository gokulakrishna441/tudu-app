import axios from "./axios";

export const fetchUsers = () => axios.get("/admin/users");
export const updateUser = (id, data) =>
  axios.put(`/admin/users/${id}`, data);
export const deleteUser = (id) =>
  axios.delete(`/admin/users/${id}`);
