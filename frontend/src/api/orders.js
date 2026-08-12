import api from "./axios";

export const orderApi = {
  checkout: (data) => api.post("/orders/checkout", data),
  myOrders: () => api.get("/orders/mine"),
  uploadPaymentProof: (orderId, formData) =>
    api.post(`/orders/${orderId}/payment-proof`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  track: (code) => api.get(`/track/${encodeURIComponent(code)}`),

  // admin
  adminList: (status) => api.get("/admin/orders", { params: status ? { status } : {} }),
  adminGet: (id) => api.get(`/admin/orders/${id}`),
  createGuestOrder: (data) => api.post("/admin/orders/guest", data),
  updateStatus: (id, data) => api.put(`/admin/orders/${id}/status`, data),

  // location / map
  listLocationHistory: (orderId) => api.get(`/admin/orders/${orderId}/locations`),
  proposeLocation: (orderId, data) => api.post(`/admin/orders/${orderId}/location`, data),
  approveLocation: (id) => api.put(`/admin/locations/${id}/approve`),
  deleteLocation: (id) => api.delete(`/admin/locations/${id}`),

  // payment proofs (admin review)
  listPaymentProofs: (status) => api.get("/admin/payment-proofs", { params: status ? { status } : {} }),
  reviewPaymentProof: (id, status) => api.put(`/admin/payment-proofs/${id}/review`, { status }),
};
