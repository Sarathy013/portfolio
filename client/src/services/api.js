import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const submitContact = async (data) => {
  const response = await api.post('/contact', data);
  return response.data;
};

export default api;
