import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000', // json-server base URL
});

// User authentication endpoints
export const login = (credentials) => api.post('/login', credentials);
export const register = (userData) => api.post('/register', userData);
export const getUserProfile = (userId) => api.get(`/users/${userId}`);
export const updateUserProfile = (userId, profileData) => api.put(`/users/${userId}`, profileData);

// Shopping list endpoints
export const getShoppingLists = (userId) => api.get(`/shoppingLists?userId=${userId}`);
export const addShoppingList = (listData) => api.post('/shoppingLists', listData);
export const updateShoppingList = (listId, listData) => api.put(`/shoppingLists/${listId}`, listData);
export const deleteShoppingList = (listId) => api.delete(`/shoppingLists/${listId}`);

export default api;