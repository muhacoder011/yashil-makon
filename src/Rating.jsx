import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Medal, Award, Users, Crown, TrendingUp, Shield, Globe, GraduationCap, Leaf, BookMarked } from 'lucide-react';
import { fetchUsers } from './api';
import { ALL_DIRECTIONS } from './ai/index';

export default function Rating() {
  const [users, setUsers] = useState([]);
  const allDirections = ALL_DIRECTIONS;

  useEffect(() => {
    fetchUsers().then(setUsers);
  }, []);

  const getRankIcon = (index) => {
    if (index === 0) return <Trophy color="#fbbf24" size={24} />;
    if (index === 1) return <Medal color="#94a3b8" size={24} />;
    if (index === 2) return <Award color="#b45309" size={24} />;
    return null;
  };

  const getRankBadge = (index) => {
    if (index === 0) return { label: '1-o\'rin', color: '#fbbf24', bg: '#fef3c7' };
    if (index === 1) return { label: '2-o\'rin', color: '#64748b', bg: '#f1f5f9' };
    if (index === 2) return { label: '3-o\'rin', color: '#b45309', bg: '#fffbeb' };
    return null;
  };

  const getRankStyle = (index) => {
    if (index === 0) {
      return {
        background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
        borderLeft: '4px solid #fbbf24',
        boxShadow: '0 4px 12px rgba(251, 191, 36, 0.3)'
      };
    }
    if (index === 1) {
      return {
        background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)',
        borderLeft: '4px solid #94a3b8'
      };
    }
    if (index === 2) {
      return {
        background: 'linear-gradient(135deg, #fffbeb, #fef3c7)',
        borderLeft: '4px solid #b45309'
      };
    }
    return {};
  };

  const totalCoins = users.reduce((sum, u) => sum + u.coins, 0);
  const topUser = users.length > 0 ? users[0] : null;

  return (
    <div className="container" style={{ padding: 'clamp(1.5rem, 4vw, 3rem) 3rem' }}>
      <div className="layout-two-col">
        {/* Chap — Yo'nalishlar tezkor sidebar */}
        <div className="layout-sidebar">
          <div className="sidebar-direction-card fade-in">
            <p style={{
              color: 'var(--text-muted)',
              fontSize: '0.7rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '1rem',
            }}>
              Yo'nalishlar / Bo'limlar
            </p>
            <div className="direction-quick-access direction-quick-access-vertical" style={{ justifyContent: 'center' }}>
              {allDirections.map(dir => {
                const Icon = dir.id === 'jasorat' ? Shield : dir.id === 'ibrat' ? Globe : dir.id === 'ustoz' ? GraduationCap : dir.id === 'yashil-makon' ? Leaf : BookMarked;
                return (
                  <Link
                    key={dir.id}
                    to="/yonalishlar"
                    className="direction-quick-btn"
                    style={{
                      borderColor: dir.color,
                      width: '100%',
                      justifyContent: 'flex-start',
                      padding: '0.7rem 1rem',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = dir.bgGradient;
                      e.currentTarget.style.color = dir.color;
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = '';
                      e.currentTarget.style.color = '';
                      e.currentTarget.style.transform = '';
                    }}
                  >
                    <Icon size={18} color={dir.color} />
                    <span style={{ fontWeight: 600 }}>{dir.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* O'ng — Asosiy kontent */}
        <div className="layout-content">
          {/* Header */}
      <div className="fade-in" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--primary-light), var(--primary))',
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1rem',
          boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)'
        }}>
          <Trophy size={36} color="white" />
        </div>
        <h1 style={{ margin: '0 0 0.5rem 0' }}>Reyting</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto' }}>
          Eng faol ishtirokchilar reytingi. Qancha ko'p tanga to'plasangiz, reytingda shuncha yuqori o'rinni egallaysiz!
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
        gap: '1rem',
        marginBottom: '2rem' 
      }} className="fade-in fade-in-delay-1">
        <div className="glass-panel" style={{ textAlign: 'center', padding: '1.25rem' }}>
          <Users size={24} style={{ color: 'var(--primary)', marginBottom: '0.5rem' }} />
          <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--text-secondary)' }}>Ishtirokchilar</p>
          <strong style={{ fontSize: '1.5rem', color: 'var(--primary-dark)' }}>{users.length}</strong>
        </div>
        <div className="glass-panel" style={{ textAlign: 'center', padding: '1.25rem' }}>
          <TrendingUp size={24} style={{ color: 'var(--primary)', marginBottom: '0.5rem' }} />
          <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--text-secondary)' }}>Jami tangalar</p>
          <strong style={{ fontSize: '1.5rem', color: 'var(--primary-dark)' }}>{totalCoins}</strong>
        </div>
        <div className="glass-panel" style={{ textAlign: 'center', padding: '1.25rem' }}>
          <Crown size={24} style={{ color: '#fbbf24', marginBottom: '0.5rem' }} />
          <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--text-secondary)' }}>Peshtaxta (Leader)</p>
          <strong style={{ fontSize: '1.25rem', color: 'var(--primary-dark)' }}>
            {topUser ? topUser.name : '—'}
          </strong>
        </div>
      </div>

      {/* ===== Desktop Table ===== */}
      <div className="glass-panel desktop-table" style={{ padding: 0, overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '500px' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border)', background: 'var(--primary-light)' }}>
              <th style={{ padding: '0.875rem 1rem' }}>O'rin</th>
              <th style={{ padding: '0.875rem 1rem' }}>Ism Familiya</th>
              <th style={{ padding: '0.875rem 1rem' }}>Mahalla</th>
              <th style={{ padding: '0.875rem 1rem' }}>Tangalar</th>
              <th style={{ padding: '0.875rem 1rem' }}>Holati</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <Users size={36} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
                  <p style={{ margin: 0 }}>Hozircha ishtirokchilar yo'q. Birinchi bo'ling!</p>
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
                    <td style={{ padding: '0.875rem 1rem', fontWeight: 'bold' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {index + 1} {icon}
                      </div>
                    </td>
                    <td style={{ padding: '0.875rem 1rem', fontWeight: '500' }}>{user.name}</td>
                    <td style={{ padding: '0.875rem 1rem' }}>{user.mahalla}</td>
                    <td style={{ padding: '0.875rem 1rem', color: 'var(--primary-dark)', fontWeight: 'bold' }}>
                      {user.coins}
                    </td>
                    <td style={{ padding: '0.875rem 1rem' }}>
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
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ===== Mobile Cards ===== */}
      <div className="mobile-cards">
        {users.length === 0 ? (
          <div className="glass-panel" style={{ textAlign: 'center', padding: '2.5rem' }}>
            <Users size={36} style={{ marginBottom: '0.5rem', opacity: 0.5 }} />
            <p style={{ margin: 0 }}>Hozircha ishtirokchilar yo'q. Birinchi bo'ling!</p>
          </div>
        ) : (
          users.map((user, index) => {
            const rankBadge = getRankBadge(index);
            const icon = getRankIcon(index);
            const rankStyle = getRankStyle(index);
            return (
              <div key={user.id} className="glass-panel" style={{ 
                padding: '1rem', 
                marginBottom: '0.75rem',
                ...rankStyle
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
              </div>
            );
          })
        )}
      </div>{/* .mobile-cards */}
        </div>{/* .layout-content */}
      </div>{/* .layout-two-col */}
    </div>
  );
}