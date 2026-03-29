import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const createPaymentIntent = async (amount, currency, customerEmail, description) => {
  try {
    const response = await api.post('/payments/create-intent', {
      amount: parseInt(amount),
      currency,
      customer_email: customerEmail,
      description,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const getPayment = async (paymentId) => {
  try {
    const response = await api.get(`/payments/${paymentId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const listPayments = async () => {
  try {
    const response = await api.get('/payments');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export default api;
