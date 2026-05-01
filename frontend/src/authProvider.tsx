import { AuthProvider } from 'react-admin';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const STORAGE_KEY = 'stoat_admin_token';

export const getToken = () => localStorage.getItem(STORAGE_KEY);

export const setToken = (token: string) => localStorage.setItem(STORAGE_KEY, token);

export const removeToken = () => localStorage.removeItem(STORAGE_KEY);

export const authProvider: AuthProvider = {
  login: async ({ username, password }) => {
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      throw new Error('Invalid credentials');
    }

    const data = await response.json();
    setToken(data.token);
    return Promise.resolve();
  },
  logout: () => {
    removeToken();
    return Promise.resolve();
  },
  checkAuth: async () => {
    const token = getToken();
    if (!token) {
      return Promise.reject();
    }

    try {
      const response = await fetch(`${API_URL}/api/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        return Promise.reject();
      }
      return Promise.resolve();
    } catch {
      return Promise.reject();
    }
  },
  checkError: (error) => {
    const status = error.status;
    if (status === 401 || status === 403) {
      removeToken();
      return Promise.reject();
    }
    return Promise.resolve();
  },
  getIdentity: async () => {
    const token = getToken();
    if (!token) {
      return Promise.reject();
    }

    const response = await fetch(`${API_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      return Promise.reject();
    }

    const user = await response.json();
    return Promise.resolve({
      id: user._id,
      fullName: user.name,
      avatar: undefined,
    });
  },
  getPermissions: () => {
    const token = getToken();
    if (!token) {
      return Promise.resolve([]);
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return Promise.resolve(payload.permissions || []);
    } catch {
      return Promise.resolve([]);
    }
  },
};