import api from "./axios";

export const getCustomers = () => api.get("/customers");
export const addCustomer = (data) => api.post("/customers", data);
export const deleteCustomer = (id) => api.delete(`/customers/${id}`);
export const updateCustomer = (id, data) =>
  api.put(`/customers/${id}`, data);

