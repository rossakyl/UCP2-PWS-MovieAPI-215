// Helper Client-Side Autentikasi.
const API_URL = '/api/auth';

const getToken = () => localStorage.getItem('token');
const getUser = () => JSON.parse(localStorage.getItem('user'));

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login.html';
};

const checkAuth = (requiredRole) => {
  const token = getToken();
  const user = getUser();

  if (!token || !user) {
    window.location.href = '/login.html';
    return;
  }

  if (requiredRole && user.role !== requiredRole) {
    alert('Akses Ditolak.');
    window.location.href = user.role === 'admin' ? '/admin-dashboard.html' : '/user-dashboard.html';
  }
};