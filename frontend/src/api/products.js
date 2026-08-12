import api from "./axios";

export const productApi = {
  list: () => api.get("/products"),
  get: (id) => api.get(`/products/${id}`),

  // admin
  adminList: () => api.get("/admin/products"),
  create: (formData) =>
    api.post("/admin/products", formData, { headers: { "Content-Type": "multipart/form-data" } }),
  update: (id, formData) =>
    api.put(`/admin/products/${id}`, formData, { headers: { "Content-Type": "multipart/form-data" } }),
  remove: (id) => api.delete(`/admin/products/${id}`),
};
