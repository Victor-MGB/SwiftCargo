import api from "./axios";

export const adminApi = {
  dashboardStats: () => api.get("/admin/dashboard-stats"),
  listClients: () => api.get("/admin/clients"),
  getClientActivity: (id) => api.get(`/admin/clients/${id}`),
};
