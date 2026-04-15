import api from "./api";

export const fetchFavorites = () => api.get("/favorites");
export const addFavorite = (itemId) => api.post("/favorites", { itemId });
export const removeFavorite = (id) => api.delete(`/favorites/${id}`);
