import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Medal, Award, Lock, LogOut, Trash2, RefreshCw, Users, Shield, TrendingUp, Crown, Activity, Clock, Compass, ArrowRight } from 'lucide-react';
import { fetchUsers, resetUserCoins, deleteUser, fetchAdminActivities } from './api';
import { ALL_DIRECTIONS, getDirectionDesign } from './ai/index';

const ADMIN_PASSWORD_KEY = 'yashil_makon_admin_password';
const ADMIN_AUTH_KEY = 'yashil_makon_admin_auth';
const DEFAULT_ADMIN_PASSWORD = 'admin123';

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [activities, setActivities] = useState([]);
  const [activeTab, setActiveTab] = useState('users'); // 'users' | 'activities'
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showSetPassword, setShowSetPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [directionsStats, setDirectionsStats] = useState([]);
  const navigate = useNavigate();

  // Check if already authenticated
  useEffect(() => {
    const auth = localStorage.getItem(ADMIN_AUTH_KEY);
    if (auth === 'true') {
      setAuthenticated(true);
      loadUsers();
      loadActivities();
    }
  }, []);

  const loadUsers = async () => {
    const savedUsers = await fetchUsers();
    setUsers(savedUsers);
  };

  const loadActivities = async () => {
    try {
      const data = await fetchAdminActivities(100);
      setActivities(data || []);
    } catch {
      // silent
    }
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const storedPassword = localStorage.getItem(ADMIN_PASSWORD_KEY) || DEFAULT_ADMIN_PASSWORD;
    if (password === storedPassword) {
      localStorage.setItem(ADMIN_AUTH_KEY, 'true');
      setAuthenticated(true);
      loadUsers();
    } else {
      setError("Parol noto'g'ri! Qaytadan urinib ko'ring.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(ADMIN_AUTH_KEY);
    setAuthenticated(false);
    setPassword('');
  };

  const handleSetPassword = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!newPassword || newPassword.length < 4) {
      setError("Parol kamida 4 belgidan iborat bo'lishi kerak!");
      return;
    }

    localStorage.setItem(ADMIN_PASSWORD_KEY, newPassword);
    setSuccess("Yangi parol muvaffaqiyatli o'rnatildi!");
    setNewPassword('');
    setShowSetPassword(false);
  };

  const handleDeleteUser = async (userId) => {
    await deleteUser(userId);
    
    setConfirmDelete(null);
    await loadUsers();
    setSuccess("Foydalanuvchi muvaffaqiyatli o'chirildi!");
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleResetCoins = async (userId) => {
    await resetUserCoins(userId);
    
    await loadUsers();
    setSuccess("Tangalar muvaffaqiyatli tiklandi (0 ga o'rnatildi)!");
    setTimeout(() => setSuccess(''), 3000);
  };

  const getRankIcon = (index) => {
    if (index === 0) return <Trophy color="#fbbf24" size={22} />;
    if (index === 1) return <Medal color="#94a3b8" size={22} />;
    if (index === 2) return <Award color="#b45309" size={22} />;
    return null;
  };

  const getRankBadge = (index) => {
    if (index === 0) return { label: '1-o\'rin', color: '#fbbf24', bg: '#fef3c7' };
    if (index === 1) return { label: '2-o\'rin', color: '#64748b', bg: '#f1f5f9' };
    if (index === 2) return { label: '3-o\'rin', color: '#b45309', bg: '#fffbeb' };
    return null;
  };

  // -------- Admin Login Form --------
  if (!authenticated) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <div className="glass-panel" style={{ width: '100%', maxWidth: '420px', margin: '1rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{
              background: 'var(--primary-light)',
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem'
            }}>
              <Shield size={40} style={{ color: 'var(--primary)' }} />
            </div>
            <h2>Admin Panel</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Davom etish uchun admin parolini kiriting</p>
          </div>

          {error && (
            <div className="toast" style={{ 
              color: '#991b1b', 
              marginBottom: '1rem', 
              textAlign: 'center', 
              padding: '0.75rem', 
              background: '#fef2f2', 
              borderRadius: '0.75rem',
              fontSize: '0.9rem'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <input
              type="password"
              className="input-field"
              placeholder="Admin parolini kiriting"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              required
            />
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <Lock size={18} /> Kirish
            </button>
          </form>
        </div>
      </div>
    );
  }

  // -------- Admin Dashboard --------
  const totalCoins = users.reduce((sum, u) => sum + u.coins, 0);
  const avgCoins = users.length > 0 ? Math.round(totalCoins / users.length) : 0;
  const topUser = users.length > 0 ? users[0] : null;

  // Calculate direction stats
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('yashil_makon_activities') || '[]');
    const stats = ALL_DIRECTIONS.map(d => {
      const dirActivities = saved.filter(a => a.direction === d.id);
      const coins = dirActivities.reduce((sum, a) => sum + (a.coinsAwarded || 0), 0);
      const uniqueUsers = new Set(dirActivities.map(a => a.userId));
      return {
        ...d,
        activitiesCount: dirActivities.length,
        totalCoins: coins,
        usersCount: uniqueUsers.size,
      };
    });
    setDirectionsStats(stats);
  }, [activities]);

  return (
    <div className="container" style={{ padding: 'clamp(1.5rem, 4vw, 3rem) 3rem' }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start',
        marginBottom: '1.5rem', 
        flexDirection: 'row',
        flexWrap: 'wrap', 
        gap: '1rem' 
      }} className="fade-in">
        <div>
          <h2 style={{ margin: '0 0 0.25rem 0' }}>Admin Panel — Boshqaruv</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <Users size={14} style={{ verticalAlign: 'middle', marginRight: '0.25rem' }} />
            Jami ishtirokchilar: {users.length}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button 
            className="btn btn-secondary"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1rem', fontSize: '0.9rem' }}
            onClick={() => { setShowSetPassword(!showSetPassword); setError(''); setSuccess(''); }}
          >
            <Lock size={15} /> Parol
          </button>
          <button 
            className="btn btn-danger"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1rem', fontSize: '0.9rem' }}
            onClick={handleLogout}
          >
            <LogOut size={15} /> Chiqish
          </button>
        </div>
      </div>

      {/* Success / Error message */}
      {success && (
        <div className="toast" style={{ 
          padding: '0.75rem 1rem', 
          background: 'var(--primary-light)', 
          color: 'var(--primary-dark)',
          borderRadius: '0.75rem',
          marginBottom: '1rem',
          fontWeight: '500',
          fontSize: '0.9rem',
          textAlign: 'center'
        }}>
          {success}
        </div>
      )}

      {/* Stats Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', 
        gap: '1rem',
        marginBottom: '1.5rem' 
      }} className="fade-in fade-in-delay-1">
        <div className="glass-panel" style={{ textAlign: 'center', padding: '1rem' }}>
          <Users size={22} style={{ color: 'var(--primary)', marginBottom: '0.35rem' }} />
          <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>Ishtirokchilar</p>
          <strong style={{ fontSize: '1.35rem', color: 'var(--primary-dark)' }}>{users.length}</strong>
        </div>
        <div className="glass-panel" style={{ textAlign: 'center', padding: '1rem' }}>
          <TrendingUp size={22} style={{ color: 'var(--primary)', marginBottom: '0.35rem' }} />
          <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>Jami tangalar</p>
          <strong style={{ fontSize: '1.35rem', color: 'var(--primary-dark)' }}>{totalCoins}</strong>
        </div>
        <div className="glass-panel" style={{ textAlign: 'center', padding: '1rem' }}>
          <TrendingUp size={22} style={{ color: '#f59e0b', marginBottom: '0.35rem' }} />
          <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>O'rtacha tanga</p>
          <strong style={{ fontSize: '1.35rem', color: 'var(--primary-dark)' }}>{avgCoins}</strong>
        </div>
        <div className="glass-panel" style={{ textAlign: 'center', padding: '1rem' }}>
          <Crown size={22} style={{ color: '#fbbf24', marginBottom: '0.35rem' }} />
          <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>Peshtaxta</p>
          <strong style={{ fontSize: '1rem', color: 'var(--primary-dark)' }}>{topUser ? topUser.name : '—'}</strong>
        </div>
      </div>

      {/* Change Password Form */}
      {showSetPassword && (
        <div className="glass-panel" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
          <h3 style={{ margin: '0 0 0.75rem 0', fontSize: '1rem' }}>Admin parolini o'zgartirish</h3>
          <form onSubmit={handleSetPassword} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label style={{ display: 'block', marginBottom: '0.35rem', fontWeight: '500', fontSize: '0.9rem' }}>Yangi admin paroli</label>
              <input
                type="password"
                className="input-field"
                placeholder="Kamida 4 belgi"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                style={{ marginBottom: 0 }}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ padding: '0.625rem 1.25rem', fontSize: '0.9rem' }}>
              Saqlash
            </button>
            <button 
              type="button" 
              className="btn btn-secondary" 
              style={{ padding: '0.625rem 1.25rem', fontSize: '0.9rem' }}
              onClick={() => { setShowSetPassword(false); setNewPassword(''); }}
            >
              Bekor qilish
            </button>
          </form>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <button 
          className={`btn ${activeTab === 'directions' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('directions')}
          style={{ gap: '0.35rem', fontSize: '0.85rem', padding: '0.5rem 1rem' }}
        >
          <Compass size={16} /> Yo'nalishlar ({directionsStats.length})
        </button>
        <button 
          className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => setActiveTab('users')}
          style={{ gap: '0.35rem', fontSize: '0.85rem', padding: '0.5rem 1rem' }}
        >
          <Users size={16} /> Foydalanuvchilar ({users.length})
        </button>
        <button 
          className={`btn ${activeTab === 'activities' ? 'btn-primary' : 'btn-ghost'}`}
          onClick={() => { setActiveTab('activities'); loadActivities(); }}
          style={{ gap: '0.35rem', fontSize: '0.85rem', padding: '0.5rem 1rem' }}
        >
          <Activity size={16} /> Faoliyatlar ({activities.length})
        </button>
      </div>

      {activeTab === 'directions' && (
        <div className="fade-in">
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }}>
            <Compass size={20} /> Yo'nalishlar bo'yicha boshqaruv
          </h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
            gap: '1rem',
          }}>
            {directionsStats.map((dir) => {
              const Icon = dir.id === 'jasorat' ? Shield : dir.id === 'ibrat' ? Globe : dir.id === 'ustoz' ? GraduationCap : dir.id === 'yashil-makon' ? Leaf : BookMarked;
              const design = getDirectionDesign(dir.id);
              return (
                <div
                  key={dir.id}
                  className={`glass-panel direction-card dir-${dir.id}`}
                  onClick={() => navigate(`/admin/directions/${dir.id}`)}
                  style={{
                    cursor: 'pointer',
                    padding: '1.25rem',
                    borderTop: dir.id === 'ibrat' || dir.id === 'mutolaa' ? `4px solid ${dir.color}` : `4px solid ${dir.color}`,
                    borderLeft: dir.id === 'jasorat' || dir.id === 'yashil-makon' ? `4px solid ${dir.color}` : 'none',
                    borderBottom: dir.id === 'ustoz' ? `4px solid ${dir.color}` : 'none',
                    borderRadius: dir.id === 'ibrat' ? '1.25rem' : dir.id === 'yashil-makon' ? '1.5rem' : dir.id === 'mutolaa' ? '0.75rem' : undefined,
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = design.shadowStyle;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = '';
                    e.currentTarget.style.boxShadow = '';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <div style={{
                      background: design.iconBg,
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: `0 4px 12px ${dir.color}22`,
                      border: `2px solid ${dir.color}22`,
                      fontSize: '1.5rem',
                    }}>
                      {design.decorativeIcon}
                    </div>
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1rem', color: dir.color, fontFamily: design.fontAccent }}>
                        {dir.icon} {dir.name}
                      </h4>
                      <p style={{ margin: '0.1rem 0 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        {dir.title}
                      </p>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {dir.description}
                  </p>
                  <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <div className="direction-badge" style={{ fontSize: '0.78rem', background: design.iconBg, color: dir.color, padding: '0.2rem 0.6rem', borderRadius: '0.35rem', border: `1px solid ${dir.color}22` }}>
                      {dir.activitiesCount} ta faoliyat
                    </div>
                    <div className="direction-badge" style={{ fontSize: '0.78rem', background: design.iconBg, color: dir.color, padding: '0.2rem 0.6rem', borderRadius: '0.35rem', border: `1px solid ${dir.color}22` }}>
                      {dir.usersCount} ta foydalanuvchi
                    </div>
                    <div className="direction-badge" style={{ fontSize: '0.78rem', background: design.iconBg, color: dir.color, padding: '0.2rem 0.6rem', borderRadius: '0.35rem', border: `1px solid ${dir.color}22` }}>
                      {dir.totalCoins} tanga
                    </div>
                  </div>
                  <div style={{ marginTop: '0.75rem', textAlign: 'right' }}>
                    <span style={{ fontSize: '0.82rem', color: dir.color, display: 'flex', alignItems: 'center', gap: '0.3rem', justifyContent: 'flex-end', fontFamily: design.fontAccent }}>
                      Boshqarish <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'users' ? (<>
      {/* ===== Desktop Table (visible on larger screens) ===== */}
      <div className="glass-panel desktop-table" style={{ padding: 0, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '650px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)', background: 'var(--primary-light)' }}>
              <th style={{ padding: '0.75rem 0.75rem' }}>O'rin</th>
              <th style={{ padding: '0.75rem 0.75rem' }}>Ism Familiya</th>
              <th style={{ padding: '0.75rem 0.75rem' }}>Mahalla</th>
              <th style={{ padding: '0.75rem 0.75rem' }}>Tangalar</th>
              <th style={{ padding: '0.75rem 0.75rem' }}>Holati</th>
              <th style={{ padding: '0.75rem 0.75rem', textAlign: 'center' }}>Boshqarish</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <Users size={36} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
                  <p style={{ margin: 0 }}>Hozircha foydalanuvchilar yo'q.</p>
                </td>
              </tr>
            ) : (
              users.map((user, index) => {
                const rankBadge = getRankBadge(index);
                const icon = getRankIcon(index);
                return (
                  <tr key={user.id} style={{ 
                    borderBottom: '1px solid var(--border)', 
                    background: index < 3 ? 'var(--primary-light)' : 'transparent'
                  }}>
                    <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {index + 1} {icon}
                      </div>
                    </td>
                    <td style={{ padding: '0.75rem', fontWeight: '500' }}>{user.name}</td>
                    <td style={{ padding: '0.75rem' }}>{user.mahalla}</td>
                    <td style={{ padding: '0.75rem', color: 'var(--primary-dark)', fontWeight: 'bold' }}>{user.coins}</td>
                    <td style={{ padding: '0.75rem' }}>
                      {rankBadge ? (
                        <span style={{ 
                          padding: '0.2rem 0.75rem', 
                          background: rankBadge.bg, 
                          color: rankBadge.color, 
                          borderRadius: '1rem', 
                          fontSize: '0.8rem',
                          fontWeight: '600'
                        }}>
                          {rankBadge.label}
                        </span>
                      ) : (
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>—</span>
                      )}
                    </td>
                    <td style={{ padding: '0.5rem', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '0.35rem', justifyContent: 'center' }}>
                        {confirmDelete === user.id ? (
                          <>
                            <button 
                              className="btn btn-danger" 
                              style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                              onClick={() => handleDeleteUser(user.id)}
                            >
                              Ha, o'chirish
                            </button>
                            <button 
                              className="btn btn-secondary" 
                              style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                              onClick={() => setConfirmDelete(null)}
                            >
                              Bekor qilish
                            </button>
                          </>
                        ) : (
                          <>
                            <button 
                              className="btn btn-secondary" 
                              style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}
                              onClick={() => handleResetCoins(user.id)}
                              title="Tangalarni tiklash"
                            >
                              <RefreshCw size={14} />
                            </button>
                            <button 
                              className="btn btn-danger" 
                              style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}
                              onClick={() => setConfirmDelete(user.id)}
                              title="Foydalanuvchini o'chirish"
                            >
                              <Trash2 size={14} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ===== Mobile Card View (visible on small screens) ===== */}
      <div className="mobile-cards">
        {users.length === 0 ? (
          <div className="glass-panel" style={{ textAlign: 'center', padding: '2rem' }}>
            <Users size={36} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
            <p style={{ margin: 0 }}>Hozircha foydalanuvchilar yo'q.</p>
          </div>
        ) : (
          users.map((user, index) => {
            const rankBadge = getRankBadge(index);
            const icon = getRankIcon(index);
            return (
              <div key={user.id} className="glass-panel" style={{ 
                padding: '1rem', 
                marginBottom: '0.75rem',
                borderLeft: index < 3 ? `4px solid ${rankBadge?.color || 'var(--border)'}` : '4px solid var(--border)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <strong style={{ fontSize: '1.1rem' }}>#{index + 1}</strong>
                    {icon}
                    <strong>{user.name}</strong>
                  </div>
                  {rankBadge && (
                    <span style={{ 
                      padding: '0.15rem 0.6rem', 
                      background: rankBadge.bg, 
                      color: rankBadge.color, 
                      borderRadius: '1rem', 
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      whiteSpace: 'nowrap'
                    }}>
                      {rankBadge.label}
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    {user.mahalla}
                  </span>
                  <span style={{ color: 'var(--primary-dark)', fontWeight: 'bold', fontSize: '1rem' }}>
                    {user.coins} tanga
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', justifyContent: 'flex-end' }}>
                  {confirmDelete === user.id ? (
                    <>
                      <button 
                        className="btn btn-danger" 
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                        onClick={() => handleDeleteUser(user.id)}
                      >
                        Ha, o'chirish
                      </button>
                      <button 
                        className="btn btn-secondary" 
                        style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                        onClick={() => setConfirmDelete(null)}
                      >
                        Bekor qilish
                      </button>
                    </>
                  ) : (
                    <>
                      <button 
                        className="btn btn-secondary" 
                        style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
                        onClick={() => handleResetCoins(user.id)}
                        title="Tangalarni tiklash"
                      >
                        <RefreshCw size={14} /> Tiklash
                      </button>
                      <button 
                        className="btn btn-danger" 
                        style={{ padding: '0.35rem 0.65rem', fontSize: '0.8rem' }}
                        onClick={() => setConfirmDelete(user.id)}
                        title="O'chirish"
                      >
                        <Trash2 size={14} /> O'chirish
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      </>) : null}

      {activeTab === 'activities' && (
        <div className="glass-panel fade-in">
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }}>
            <Activity size={20} /> So'nggi faoliyatlar
          </h3>
          {activities.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
              <Activity size={40} style={{ opacity: 0.3, marginBottom: '0.5rem' }} />
              <p style={{ margin: 0 }}>Hozircha faoliyatlar yo'q.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {activities.slice(0, 50).map((act, i) => {
                const directionColors = { jasorat: '#dc2626', ibrat: '#2563eb', ustoz: '#7c3aed', 'yashil-makon': '#16a34a', mutolaa: '#d97706' };
                const directionIcons = { jasorat: '🦅', ibrat: '🌍', ustoz: '🎓', 'yashil-makon': '🌿', mutolaa: '📚' };
                const color = directionColors[act.direction] || 'var(--border)';
                const icon = directionIcons[act.direction] || '📋';
                return (
                  <div key={act.id || i} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.6rem 0.75rem',
                    background: 'var(--background)',
                    borderRadius: '0.5rem',
                    borderLeft: `3px solid ${color}`,
                  }}>
                    <span style={{ fontSize: '1.2rem' }}>{icon}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: '0.85rem', color }}>{act.user?.name || 'Noma\'lum'}</strong>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{act.direction}</span>
                      </div>
                      <p style={{ margin: '0.1rem 0 0 0', fontSize: '0.78rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {act.description || act.activityType}
                      </p>
                      <p style={{ margin: '0.05rem 0 0 0', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                        <Clock size={10} style={{ verticalAlign: 'middle', marginRight: '0.15rem' }} />
                        {formatDate(act.createdAt)}
                      </p>
                    </div>
                    {act.coinsAwarded > 0 && (
                      <div style={{ background: 'var(--primary-light)', color: 'var(--primary-dark)', fontSize: '0.78rem', fontWeight: 600, padding: '0.2rem 0.5rem', borderRadius: '0.35rem', whiteSpace: 'nowrap' }}>
                        +{act.coinsAwarded}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
