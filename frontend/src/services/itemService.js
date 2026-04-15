import api from "./api";

export const fetchItems = (params) => api.get("/items", { params });
export const fetchItemById = (id) => api.get(`/items/${id}`);
