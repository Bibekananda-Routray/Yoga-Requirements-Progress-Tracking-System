import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const authAPI = {
  register: (data) => axios.post(`${API_URL}/auth/register`, data),
  login: (data) => axios.post(`${API_URL}/auth/login`, data),
  googleAuth: (data) => axios.post(`${API_URL}/auth/google`, data),
  getProfile: (token) => axios.get(`${API_URL}/auth/profile`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  updateProfile: (data, token) => axios.put(`${API_URL}/auth/profile`, data, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  forgotPassword: (data) => axios.post(`${API_URL}/auth/forgotpassword`, data),
  resetPassword: (token, data) => axios.put(`${API_URL}/auth/resetpassword/${token}`, data)
};

const healthAPI = {
  createProfile: (data, token) => axios.post(`${API_URL}/health/profile`, data, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  getProfile: (token) => axios.get(`${API_URL}/health/profile`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  updateProfile: (data, token) => axios.put(`${API_URL}/health/profile`, data, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  addCondition: (data, token) => axios.post(`${API_URL}/health/conditions`, data, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  getConditions: (token) => axios.get(`${API_URL}/health/conditions`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  deleteCondition: (id, token) => axios.delete(`${API_URL}/health/conditions/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  })
};

const yogaAPI = {
  getRecommendations: (token) => axios.get(`${API_URL}/yoga/recommendations`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  getAsanas: (params) => axios.get(`${API_URL}/yoga/asanas`, { params }),
  getAsanaById: (id) => axios.get(`${API_URL}/yoga/asanas/${id}`),
  getPranayama: (params) => axios.get(`${API_URL}/yoga/pranayama`, { params }),
  getPranayamaById: (id) => axios.get(`${API_URL}/yoga/pranayama/${id}`),
  createAsana: (data, token) => axios.post(`${API_URL}/yoga/asanas`, data, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  updateAsana: (id, data, token) => axios.put(`${API_URL}/yoga/asanas/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  deleteAsana: (id, token) => axios.delete(`${API_URL}/yoga/asanas/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  })
};

const progressAPI = {
  createRecord: (data, token) => axios.post(`${API_URL}/progress/records`, data, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  getRecords: (token, days) => axios.get(`${API_URL}/progress/records`, {
    params: { days },
    headers: { Authorization: `Bearer ${token}` }
  }),
  getAnalytics: (token) => axios.get(`${API_URL}/progress/analytics`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  updateRecord: (id, data, token) => axios.put(`${API_URL}/progress/records/${id}`, data, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  deleteRecord: (id, token) => axios.delete(`${API_URL}/progress/records/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  })
};

export { authAPI, healthAPI, yogaAPI, progressAPI };
