import api from "./api";

export const fetchBuyerAppointments = () => api.get("/appointments/buyer");
export const fetchSellerAppointments = () => api.get("/appointments/seller");
export const createAppointment = (payload) => api.post("/appointments", payload);
export const updateAppointmentStatus = (appointmentId, payload) =>
  api.put(`/appointments/${appointmentId}`, payload);
