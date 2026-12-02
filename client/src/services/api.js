const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
}

export const api = {
  buyGiftCard: (amount, email, message) =>
    request('/gift-cards/buy', {
      method: 'POST',
      body: JSON.stringify({ amount, email, message }),
    }),

  redeemGiftCard: (code) =>
    request('/gift-cards/redeem', {
      method: 'POST',
      body: JSON.stringify({ code }),
    }),

  getGiftCards: (email) =>
    request(`/gift-cards${email ? `?email=${encodeURIComponent(email)}` : ''}`),

  getGiftCard: (code) =>
    request(`/gift-cards/${code}`),
};