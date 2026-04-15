import api from "./api";

export const approveListing = (id) => api.put(`/admin/items/${id}/approve`);
export const rejectListing = (id) => api.put(`/admin/items/${id}/reject`);
export const fetchUsers = () => api.get("/admin/users");
export const deleteUser = (id) => api.delete(`/admin/users/${id}`);
