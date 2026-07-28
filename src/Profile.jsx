import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Coins, Loader, Sparkles, Shield, Globe, GraduationCap, Leaf, BookMarked,
  TrendingUp, Calendar, Clock, User, ArrowRight, RefreshCw, Activity
} from 'lucide-react';
import { fetchUserStats, fetchUserActivities } from './api';
import { ALL_DIRECTIONS, DIRECTION_MODULES } from './ai/index';

const DIRECTION_ICONS = {
  'jasorat': Shield,
  'ibrat': Globe,
  'ustoz': GraduationCap,
  'yashil-makon': Leaf,
  'mutolaa': BookMarked,
};

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    const savedUser = localStorage.getItem('yashil_makon_user');
    if (!savedUser) {
      navigate('/login');
      return;
    }
    const parsed = JSON.parse(savedUser);
    setUser(parsed);
    loadData(parsed.id);
  }, [navigate]);

  const loadData = async (userId) => {
    setLoading(true);
    try {
      const [statsData, activitiesData] = await Promise.all([
        fetchUserStats(userId),
        fetchUserActivities(userId),
      ]);
      setStats(statsData);
      setActivities(activitiesData || []);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  const getDirectionInfo = (dirId) => ALL_DIRECTIONS.find(d => d.id === dirId);

  const filteredActivities = activeFilter === 'all' 
    ? activities 
    : activities.filter(a => a.direction === activeFilter);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', marginTop: '4rem', padding: '2rem' }}>
        <Loader size={32} className="pulse" style={{ color: 'var(--primary)' }} />
        <p style={{ marginTop: '1rem' }}>Yuklanmoqda...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="container" style={{ padding: 'clamp(1.5rem, 4vw, 3rem) 1.5rem' }}>
      {/* Header */}
      <div className="fade-in" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary-light), var(--primary))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <User size={36} color="white" />
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ margin: '0 0 0.25rem 0' }}>{user.name}</h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              🏘️ {user.mahalla || 'Mahalla kiritilmagan'}
            </p>
            <p style={{ margin: '0.15rem 0 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              💰 Jami tangalar: <strong style={{ color: 'var(--primary-dark)' }}>{user.coins}</strong>
              {' · '}
              📋 Faoliyatlar: <strong>{stats?.totalActivities || 0}</strong>
            </p>
          </div>
          <Link to="/dashboard" className="btn btn-secondary" style={{ gap: '0.35rem', fontSize: '0.85rem', padding: '0.5rem 1rem' }}>
            Dashboard <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Direction Stats */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', 
        gap: '0.75rem',
        marginBottom: '2rem'
      }} className="fade-in fade-in-delay-1">
        {ALL_DIRECTIONS.map(dir => {
          const Icon = DIRECTION_ICONS[dir.id] || Leaf;
          const stat = stats?.directionStats?.find(s => s.direction === dir.id);
          const isFiltered = activeFilter === dir.id;

          return (
            <div 
              key={dir.id}
              className="glass-panel"
              style={{
                padding: '1rem',
                cursor: 'pointer',
                borderTop: `3px solid ${dir.color}`,
                background: isFiltered ? dir.bgGradient : undefined,
                transition: 'all 0.3s ease',
              }}
              onClick={() => setActiveFilter(isFiltered ? 'all' : dir.id)}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <div style={{ background: dir.bgGradient, width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} color={dir.color} />
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: dir.color }}>{dir.name}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
                <div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'block' }}>🪙 Tanga</span>
                  <strong style={{ color: dir.color }}>{stat?.coins || 0}</strong>
                </div>
                <div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'block' }}>📋 Faoliyat</span>
                  <strong style={{ color: dir.color }}>{stat?.activities || 0}</strong>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Quote */}
      {(() => {
        const dir = ALL_DIRECTIONS.find(d => d.id === (activeFilter !== 'all' ? activeFilter : ALL_DIRECTIONS[Math.floor(Math.random() * ALL_DIRECTIONS.length)].id));
        const mod = dir ? DIRECTION_MODULES[dir.id] : null;
        const quote = mod?.getRandomQuote?.();
        if (!quote) return null;
        return (
          <div style={{ background: dir?.bgGradient || '#f0fdf4', borderRadius: '0.75rem', padding: '1rem', marginBottom: '1.5rem', textAlign: 'center' }}>
            <p style={{ fontStyle: 'italic', margin: 0, color: dir?.color || 'var(--primary-dark)', fontSize: '0.95rem' }}>
              "✨ {quote}"
            </p>
          </div>
        );
      })()}

      {/* Activity History */}
      <div className="glass-panel fade-in fade-in-delay-2">
        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem' }}>
          <Activity size={20} /> Faoliyatlar Tarixi
        </h3>

        {/* Filter */}
        <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <button 
            className={`btn ${activeFilter === 'all' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveFilter('all')}
            style={{ fontSize: '0.8rem', padding: '0.35rem 0.7rem' }}
          >
            Barchasi
          </button>
          {ALL_DIRECTIONS.map(dir => (
            <button 
              key={dir.id}
              className={`btn ${activeFilter === dir.id ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setActiveFilter(dir.id)}
              style={{ fontSize: '0.8rem', padding: '0.35rem 0.7rem', background: activeFilter === dir.id ? dir.color : undefined }}
            >
              <dir.icon size={18} style={{verticalAlign: 'middle'}} /> {dir.name}
            </button>
          ))}
        </div>

        {filteredActivities.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-secondary)' }}>
            <Activity size={40} style={{ opacity: 0.3, marginBottom: '0.75rem' }} />
            <p>Hozircha faoliyat yo'q. Dashboardda video yuklab yoki Yo'nalishlar sahifasida AI bilan ishlang!</p>
            <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: '0.75rem', gap: '0.35rem', fontSize: '0.85rem', padding: '0.5rem 1rem' }}>
              <Sparkles size={15} /> Dashboardga o'tish
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {filteredActivities.slice(0, 30).map((act, i) => {
              const dir = getDirectionInfo(act.direction);
              return (
                <div key={act.id || i} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.65rem 0.75rem',
                  background: 'var(--background)',
                  borderRadius: '0.5rem',
                  borderLeft: `3px solid ${dir?.color || 'var(--border)'}`,
                }}>
                  <div style={{ fontSize: '1.3rem' }}>{dir?.icon || '📋'}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {act.description || act.activityType || 'Faoliyat'}
                    </p>
                    <p style={{ margin: '0.1rem 0 0 0', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                      <Clock size={11} style={{ verticalAlign: 'middle', marginRight: '0.2rem' }} />
                      {formatDate(act.createdAt)}
                      {act.coinsAwarded > 0 && (
                        <> · 🪙 <strong>+{act.coinsAwarded}</strong></>
                      )}
                    </p>
                  </div>
                  {act.coinsAwarded > 0 && (
                    <div style={{
                      background: 'var(--primary-light)',
                      color: 'var(--primary-dark)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.35rem',
                      whiteSpace: 'nowrap',
                    }}>
                      +{act.coinsAwarded}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Links */}
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }} className="fade-in fade-in-delay-3">
        <Link to="/yonalishlar" className="btn btn-secondary" style={{ gap: '0.35rem', padding: '0.55rem 1.2rem', fontSize: '0.85rem' }}>
          <Sparkles size={15} /> Yo'nalishlar AI
        </Link>
        <Link to="/dashboard" className="btn btn-secondary" style={{ gap: '0.35rem', padding: '0.55rem 1.2rem', fontSize: '0.85rem' }}>
          <TrendingUp size={15} /> Dashboard
        </Link>
        <Link to="/rating" className="btn btn-secondary" style={{ gap: '0.35rem', padding: '0.55rem 1.2rem', fontSize: '0.85rem' }}>
          <TrendingUp size={15} /> Reyting
        </Link>
      </div>
    </div>
  );
}