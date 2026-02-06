import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://n8n-apps.nlabshealth.com/webhook',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.status, error.message);
    return Promise.reject(error);
  }
);
