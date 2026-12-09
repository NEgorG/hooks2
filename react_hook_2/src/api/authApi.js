import { API_URL } from '../config.js';

const AUTH_URL = `${API_URL}/auth`;

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.message || `Ошибка сервера: ${response.status}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export function register(name, email, password) {
  return request(`${AUTH_URL}/register`, {
    method: 'POST',
    body: JSON.stringify({ name, email, password })
  });
}

export function login(email, password) {
  return request(`${AUTH_URL}/login`, {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

export function getMe() {
  return request(`${AUTH_URL}/me`);
}

export function logout() {
  return request(`${AUTH_URL}/logout`, { method: 'POST' });
}