/**
 * API service for communicating with the backend.
 * Falls back to localStorage when the backend is unavailable.
 */

const API_BASE = '/api';

async function apiRequest(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const config = {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  };

  try {
    const res = await fetch(url, config);
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Server xatosi' }));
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
export async function registerUser(name, mahalla, password) {
  try {
    const user = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, mahalla, password }),
    });
    // Save to localStorage for session persistence
    localStorage.setItem('yashil_makon_user', JSON.stringify(user));
    return user;
  } catch {
    // Fallback to localStorage
    const users = JSON.parse(localStorage.getItem('yashil_makon_users') || '[]');
    const nameExists = users.some(u => u.name?.toLowerCase() === name.toLowerCase());
    if (nameExists) throw new Error('Bu ism bilan foydalanuvchi allaqachon mavjud!');
    const newUser = {
      id: Date.now().toString(),
      name,
      mahalla,
      password,
      coins: 0,
    };
    users.push(newUser);
    localStorage.setItem('yashil_makon_users', JSON.stringify(users));
    localStorage.setItem('yashil_makon_user', JSON.stringify(newUser));
    return newUser;
  }
}

export async function loginUser(name, password) {
  try {
    const user = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ name, password }),
    });
    // Save to localStorage for session persistence
    localStorage.setItem('yashil_makon_user', JSON.stringify(user));
    return user;
  } catch {
    // Fallback to localStorage
    const users = JSON.parse(localStorage.getItem('yashil_makon_users') || '[]');
    const foundUser = users.find(
      (u) => u.name?.toLowerCase() === name.toLowerCase() && u.password === password
    );
    if (!foundUser) throw new Error('Ism yoki parol noto\'g\'ri!');
    localStorage.setItem('yashil_makon_user', JSON.stringify(foundUser));
    return foundUser;
  }
}

// ===== Users =====
export async function fetchUsers() {
  try {
    return await apiRequest('/users');
  } catch {
    // Fallback to localStorage
    const users = JSON.parse(localStorage.getItem('yashil_makon_users') || '[]');
    return users.sort((a, b) => b.coins - a.coins);
  }
}

export async function updateUserCoins(userId, coinsToAdd) {
  try {
    const user = await apiRequest('/users/update-coins', {
      method: 'POST',
      body: JSON.stringify({ id: userId, coinsToAdd }),
    });
    localStorage.setItem('yashil_makon_user', JSON.stringify(user));
    return user;
  } catch {
    // Fallback to localStorage
    const users = JSON.parse(localStorage.getItem('yashil_makon_users') || '[]');
    const updatedUsers = users.map(u => {
      if (u.id === userId) {
        return { ...u, coins: (u.coins || 0) + coinsToAdd };
      }
      return u;
    });
    localStorage.setItem('yashil_makon_users', JSON.stringify(updatedUsers));
    const updatedUser = updatedUsers.find(u => u.id === userId);
    if (updatedUser) {
      localStorage.setItem('yashil_makon_user', JSON.stringify(updatedUser));
    }
    return updatedUser;
  }
}

export async function resetUserCoins(userId) {
  try {
    const user = await apiRequest(`/users/reset-coins/${userId}`, { method: 'POST' });
    const currentUser = JSON.parse(localStorage.getItem('yashil_makon_user') || '{}');
    if (currentUser.id === userId) {
      localStorage.setItem('yashil_makon_user', JSON.stringify(user));
    }
    return user;
  } catch {
    // Fallback to localStorage
    const users = JSON.parse(localStorage.getItem('yashil_makon_users') || '[]');
    const updatedUsers = users.map(u => u.id === userId ? { ...u, coins: 0 } : u);
    localStorage.setItem('yashil_makon_users', JSON.stringify(updatedUsers));
    const currentUser = JSON.parse(localStorage.getItem('yashil_makon_user') || '{}');
    if (currentUser.id === userId) {
      localStorage.setItem('yashil_makon_user', JSON.stringify({ ...currentUser, coins: 0 }));
    }
    return updatedUsers.find(u => u.id === userId);
  }
}

export async function deleteUser(userId) {
  try {
    const result = await apiRequest(`/users/${userId}`, { method: 'DELETE' });
    const currentUser = JSON.parse(localStorage.getItem('yashil_makon_user') || '{}');
    if (currentUser.id === userId) {
      localStorage.removeItem('yashil_makon_user');
    }
    return result;
  } catch {
    // Fallback to localStorage
    let users = JSON.parse(localStorage.getItem('yashil_makon_users') || '[]');
    users = users.filter(u => u.id !== userId);
    localStorage.setItem('yashil_makon_users', JSON.stringify(users));
    const currentUser = JSON.parse(localStorage.getItem('yashil_makon_user') || '{}');
    if (currentUser.id === userId) {
      localStorage.removeItem('yashil_makon_user');
    }
    return { success: true };
  }
}
