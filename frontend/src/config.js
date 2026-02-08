export default {
  api: {
    baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000',
    endpoints: {
      leads: '/api/leads',
      login: '/api/auth/login'
    }
  }
};
