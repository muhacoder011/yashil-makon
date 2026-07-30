/**
 * API service for communicating with the backend.
 * Uses JWT tokens for authentication.
 */

const API_BASE = '/api';

// ===== Token Management =====
export function getToken() {
  return localStorage.getItem('yashil_makon_token');
}

export function setToken(token) {
  localStorage.setItem('yashil_makon_token', token);
}

export function clearToken() {
  localStorage.removeItem('yashil_makon_token');
  localStorage.removeItem('yashil_makon_user');
}

export function isAuthenticated() {
  return !!getToken();
}

export function getStoredUser() {
  const data = localStorage.getItem('yashil_makon_user');
  return data ? JSON.parse(data) : null;
}

export function setStoredUser(user) {
  localStorage.setItem('yashil_makon_user', JSON.stringify(user));
}

async function apiRequest(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const headers = { 'Content-Type': 'application/json' };

  // Attach token if available
  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = { headers, ...options };

  try {
    const res = await fetch(url, config);
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Server xatosi' }));
      // If 401 and we have a token, token might be expired
      if (res.status === 401 && token) {
        clearToken();
      }
      throw new Error(err.error || `HTTP ${res.status}`);
    }
    return await res.json();
  } catch (err) {
    if (err.name === 'TypeError' && err.message === 'Failed to fetch') {
      throw new Error('Server bilan bog\'lanib bo\'lmadi. Backend ishlayotganiga ishonch hosil qiling.');
    }
    throw err;
  }
}

// ===== Auth =====
export async function registerUser(phone, mahalla, password, name = '', direction = '') {
  const data = await apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ phone, mahalla, password, name: name || undefined, direction: direction || undefined }),
  });
  setToken(data.token);
  setStoredUser(data.user);
  return data.user;
}

export async function loginUser(phone, password) {
  const data = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ phone, password }),
  });
  setToken(data.token);
  setStoredUser(data.user);
  return data.user;
}

export async function sendOtp(phone) {
  return await apiRequest('/auth/send-otp', {
    method: 'POST',
    body: JSON.stringify({ phone }),
  });
}

export async function verifyOtp(phone, code) {
  return await apiRequest('/auth/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ phone, code }),
  });
}

export async function fetchCurrentUser() {
  const data = await apiRequest('/auth/me');
  if (data) {
    setStoredUser(data);
  }
  return data;
}

// ===== Users =====
export async function fetchUsers() {
  return await apiRequest('/users');
}

export async function updateUserCoins(userId, coinsToAdd) {
  const user = await apiRequest('/users/update-coins', {
    method: 'POST',
    body: JSON.stringify({ id: userId, coinsToAdd }),
  });
  setStoredUser(user);
  return user;
}

export async function resetUserCoins(userId) {
  const user = await apiRequest(`/users/reset-coins/${userId}`, { method: 'POST' });
  const currentUser = getStoredUser();
  if (currentUser && currentUser.id === userId) {
    setStoredUser(user);
  }
  return user;
}

export async function deleteUser(userId) {
  const result = await apiRequest(`/users/${userId}`, { method: 'DELETE' });
  const currentUser = getStoredUser();
  if (currentUser && currentUser.id === userId) {
    clearToken();
  }
  return result;
}

// ===== Activities =====
export async function logActivity(userId, direction, activityType, description, coinsAwarded = 0) {
  return await apiRequest('/activities', {
    method: 'POST',
    body: JSON.stringify({ userId, direction, activityType, description, coinsAwarded }),
  });
}

export async function fetchUserActivities(userId, direction = null) {
  const params = direction ? `?direction=${direction}` : '';
  return await apiRequest(`/activities/${userId}${params}`);
}

export async function fetchUserStats(userId) {
  return await apiRequest(`/stats/${userId}`);
}

export async function fetchAdminActivities(limit = 100) {
  return await apiRequest(`/admin/activities?limit=${limit}`);
}

// ===== Video Lessons =====
export async function createVideoLesson(title, description, videoUrl) {
  return await apiRequest('/admin/video-lessons', {
    method: 'POST',
    body: JSON.stringify({ title, description, videoUrl }),
  });
}

export async function fetchVideoLessons(direction = 'ustoz') {
  return await apiRequest(`/admin/video-lessons?direction=${direction}`);
}

export async function deleteVideoLesson(id) {
  return await apiRequest(`/admin/video-lessons/${id}`, { method: 'DELETE' });
}
