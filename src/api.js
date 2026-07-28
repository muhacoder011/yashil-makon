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

// ===== Activities =====
export async function logActivity(userId, direction, activityType, description, coinsAwarded = 0) {
  try {
    return await apiRequest('/activities', {
      method: 'POST',
      body: JSON.stringify({ userId, direction, activityType, description, coinsAwarded }),
    });
  } catch {
    // Fallback: store in localStorage
    const activities = JSON.parse(localStorage.getItem('yashil_makon_activities') || '[]');
    const activity = {
      id: Date.now().toString(),
      userId,
      direction,
      activityType,
      description: description || '',
      coinsAwarded,
      createdAt: new Date().toISOString(),
    };
    activities.push(activity);
    localStorage.setItem('yashil_makon_activities', JSON.stringify(activities));
    return activity;
  }
}

export async function fetchUserActivities(userId, direction = null) {
  try {
    const params = direction ? `?direction=${direction}` : '';
    return await apiRequest(`/activities/${userId}${params}`);
  } catch {
    // Fallback to localStorage
    const activities = JSON.parse(localStorage.getItem('yashil_makon_activities') || '[]');
    let filtered = activities.filter(a => a.userId === userId);
    if (direction) filtered = filtered.filter(a => a.direction === direction);
    return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 50);
  }
}

export async function fetchUserStats(userId) {
  try {
    return await apiRequest(`/stats/${userId}`);
  } catch {
    // Fallback to localStorage
    const users = JSON.parse(localStorage.getItem('yashil_makon_users') || '[]');
    const user = users.find(u => u.id === userId) || JSON.parse(localStorage.getItem('yashil_makon_user') || '{}');
    const activities = JSON.parse(localStorage.getItem('yashil_makon_activities') || '[]').filter(a => a.userId === userId);
    
    const directions = ['jasorat', 'ibrat', 'ustoz', 'yashil-makon', 'mutolaa'];
    const directionStats = directions.map(dir => {
      const dirActivities = activities.filter(a => a.direction === dir);
      return {
        direction: dir,
        coins: dirActivities.reduce((sum, a) => sum + (a.coinsAwarded || 0), 0),
        activities: dirActivities.length,
      };
    });

    return {
      user: { id: user.id, name: user.name, mahalla: user.mahalla, coins: user.coins || 0 },
      directionStats,
      totalActivities: activities.length,
    };
  }
}

export async function fetchAdminActivities(limit = 100) {
  try {
    return await apiRequest(`/admin/activities?limit=${limit}`);
  } catch {
    // Fallback to localStorage
    const activities = JSON.parse(localStorage.getItem('yashil_makon_activities') || '[]');
    const users = JSON.parse(localStorage.getItem('yashil_makon_users') || '[]');
    return activities
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, limit)
      .map(a => ({
        ...a,
        user: users.find(u => u.id === a.userId) || { name: 'Unknown', mahalla: '—' },
      }));
  }
}
