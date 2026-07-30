import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Lightbulb, BookTemplate, Quote, Users, Activity, Target, List, Star, CheckCircle, Shield, Globe, GraduationCap, Leaf, BookMarked, Sparkles, TrendingUp, Clock, Crown, Video, Plus, Trash2 } from 'lucide-react';
import { ALL_DIRECTIONS, DIRECTION_MODULES, DIRECTION_GUIDES, getDirectionById, getDirectionDesign } from './ai/index';
import { fetchAdminActivities, fetchUsers, createVideoLesson, fetchVideoLessons, deleteVideoLesson } from './api';

const DIRECTION_ICONS = {
  jasorat: Shield,
  ibrat: Globe,
  ustoz: GraduationCap,
  'yashil-makon': Leaf,
  mutolaa: BookMarked,
};

export default function DirectionAdmin() {
  const { id } = useParams();
  const navigate = useNavigate();
  const direction = getDirectionById(id);
  const module = DIRECTION_MODULES[id];
  const guides = DIRECTION_GUIDES?.[id];

  const [activeTab, setActiveTab] = useState('overview');
  const [allActivities, setAllActivities] = useState([]);
  const [users, setUsers] = useState([]);
  const [customQuotes, setCustomQuotes] = useState([]);
  const [newQuote, setNewQuote] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!direction) return;

    // Load activities and users from API
    const loadData = async () => {
      try {
        const [activitiesData, usersData] = await Promise.all([
          fetchAdminActivities(1000),
          fetchUsers()
        ]);
        // Filter by this direction
        const dirActivities = (activitiesData || [])
          .filter(a => a.direction === id)
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setAllActivities(dirActivities);
        setUsers(usersData || []);
      } catch {
        // silent
      }
    };
    loadData();

    // Load custom quotes (stored locally as they're admin-specific)
    const savedQuotes = JSON.parse(localStorage.getItem(`yashil_makon_quotes_${id}`) || '[]');
    setCustomQuotes(savedQuotes);
  }, [id, direction]);

  if (!direction) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2>Yo'nalish topilmadi</h2>
        <button className="btn btn-primary" onClick={() => navigate('/admin')}>
          Admin panelga qaytish
        </button>
      </div>
    );
  }

  const Icon = DIRECTION_ICONS[id] || Leaf;
  const design = getDirectionDesign(id);

  // Get quotes from AI module + custom
  const aiQuotes = [];
  if (module) {
    // Try to extract quotes from the module
    try {
      // Call getRandomQuote multiple times to collect unique quotes
      const seen = new Set();
      for (let i = 0; i < 20; i++) {
        const q = module.getRandomQuote?.();
        if (q && !seen.has(q)) {
          seen.add(q);
          aiQuotes.push(q);
        }
      }
    } catch {}
  }

  const allQuotes = [...aiQuotes, ...customQuotes];

  // Stats
  const totalCoins = allActivities.reduce((sum, a) => sum + (a.coinsAwarded || 0), 0);
  const uniqueUsers = new Set(allActivities.map(a => a.userId));
  const directionUsers = users.filter(u => uniqueUsers.has(u.id));

  // Format date
  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  // Add custom quote
  const handleAddQuote = (e) => {
    e.preventDefault();
    if (!newQuote.trim()) return;

    const updated = [...customQuotes, { text: newQuote.trim(), addedAt: new Date().toISOString() }];
    setCustomQuotes(updated);
    localStorage.setItem(`yashil_makon_quotes_${id}`, JSON.stringify(updated));
    setNewQuote('');
    setSuccess("Yangi iqtibos qo'shildi!");
    setTimeout(() => setSuccess(''), 2000);
  };

  // Delete custom quote
  const handleDeleteQuote = (index) => {
    const updated = customQuotes.filter((_, i) => i !== index);
    setCustomQuotes(updated);
    localStorage.setItem(`yashil_makon_quotes_${id}`, JSON.stringify(updated));
    setSuccess("Iqtibos o'chirildi!");
    setTimeout(() => setSuccess(''), 2000);
  };

  // ===== Video Lessons =====
  const [videos, setVideos] = useState([]);
  const [newVideoTitle, setNewVideoTitle] = useState('');
  const [newVideoDesc, setNewVideoDesc] = useState('');
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [videoLoading, setVideoLoading] = useState(false);

  useEffect(() => {
    if (id !== 'ustoz') return;
    const loadVideos = async () => {
      try {
        const data = await fetchVideoLessons('ustoz');
        setVideos(data || []);
      } catch {}
    };
    loadVideos();
  }, [id]);

  const handleAddVideo = async (e) => {
    e.preventDefault();
    if (!newVideoTitle.trim() || !newVideoUrl.trim()) return;
    setVideoLoading(true);
    try {
      const video = await createVideoLesson(newVideoTitle.trim(), newVideoDesc.trim(), newVideoUrl.trim());
      setVideos(prev => [video, ...prev]);
      setNewVideoTitle('');
      setNewVideoDesc('');
      setNewVideoUrl('');
      setSuccess("Video dars qo'shildi!");
    } catch (err) {
      setError(err.message);
    } finally {
      setVideoLoading(false);
      setTimeout(() => setSuccess(''), 2000);
    }
  };

  const handleDeleteVideo = async (videoId) => {
    if (!confirm("Bu video darsni o'chirishni xohlaysizmi?")) return;
    try {
      await deleteVideoLesson(videoId);
      setVideos(prev => prev.filter(v => v.id !== videoId));
      setSuccess("Video dars o'chirildi!");
    } catch (err) {
      setError(err.message);
    }
    setTimeout(() => setSuccess(''), 2000);
  };

  const tabs = [
    { id: 'overview', label: 'Umumiy', icon: Activity },
    { id: 'activities', label: 'Faoliyatlar', icon: Lightbulb },
    { id: 'quotes', label: 'Iqtiboslar', icon: Quote },
    { id: 'guide', label: "Qo'llanma", icon: BookTemplate },
    { id: 'users', label: 'Foydalanuvchilar', icon: Users },
    ...(id === 'ustoz' ? [{ id: 'videos', label: 'Video Darslar', icon: Video }] : []),
  ];

  // Get activity ideas from AI module
  const getActivityIdeas = () => {
    if (!module) return [];
    try {
      const ideas = module.getActivityIdeas?.() || module.getEcoActivities?.() || [];
      return Array.isArray(ideas) ? ideas : [ideas];
    } catch {
      return [];
    }
  };

  const activityIdeas = getActivityIdeas();

  return (
    <div className={`container dir-${id}`} style={{ padding: 'clamp(1.5rem, 4vw, 3rem) 3rem' }}>
      {/* Back Button */}
      <button
        className="btn btn-ghost"
        onClick={() => navigate('/admin')}
        style={{ marginBottom: '1.25rem', gap: '0.4rem', fontSize: '0.95rem', padding: '0.6rem 1.2rem' }}
      >
        <ArrowLeft size={18} /> Admin panelga qaytish
      </button>

      {/* Success message */}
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

      {/* Direction Header */}
      <div className="direction-header" style={{
        background: direction.bgGradient,
        borderRadius: '1.25rem',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: design.shadowStyle,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div className="direction-pattern" />
        <div style={{
          position: 'absolute',
          top: '-30px',
          right: '-30px',
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: direction.color,
          opacity: 0.06,
        }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div>
            <h2 style={{ margin: 0, color: direction.color, fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontFamily: design.fontAccent }}>
              {direction.name} — Admin
            </h2>
            <p style={{ margin: '0.25rem 0 0 0', color: direction.color, opacity: 0.8, fontSize: '1rem' }}>
              {direction.title}
            </p>
            <p style={{ margin: '0.5rem 0 0 0', color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '600px', lineHeight: 1.5 }}>
              {direction.description}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
        gap: '1rem',
        marginBottom: '1.5rem' 
      }}>
        <div className="glass-panel direction-card" style={{ textAlign: 'center', padding: '1rem', background: design.iconBg, border: `1px solid ${direction.color}22` }}>
          <Activity size={22} style={{ color: direction.color, marginBottom: '0.35rem' }} />
          <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>Faoliyatlar</p>
          <strong style={{ fontSize: '1.35rem', color: direction.color }}>{allActivities.length}</strong>
        </div>
        <div className="glass-panel direction-card" style={{ textAlign: 'center', padding: '1rem', background: design.iconBg, border: `1px solid ${direction.color}22` }}>
          <TrendingUp size={22} style={{ color: direction.color, marginBottom: '0.35rem' }} />
          <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>Jami tangalar</p>
          <strong style={{ fontSize: '1.35rem', color: direction.color }}>{totalCoins}</strong>
        </div>
        <div className="glass-panel direction-card" style={{ textAlign: 'center', padding: '1rem', background: design.iconBg, border: `1px solid ${direction.color}22` }}>
          <Users size={22} style={{ color: direction.color, marginBottom: '0.35rem' }} />
          <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>Ishtirokchilar</p>
          <strong style={{ fontSize: '1.35rem', color: direction.color }}>{directionUsers.length}</strong>
        </div>
        <div className="glass-panel direction-card" style={{ textAlign: 'center', padding: '1rem', background: design.iconBg, border: `1px solid ${direction.color}22` }}>
          <Quote size={22} style={{ color: direction.color, marginBottom: '0.35rem' }} />
          <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)' }}>Iqtiboslar</p>
          <strong style={{ fontSize: '1.35rem', color: direction.color }}>{allQuotes.length}</strong>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`btn btn-dir-${id} ${activeTab === tab.id ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab(tab.id)}
            style={{
              gap: '0.35rem',
              fontSize: '0.85rem',
              padding: '0.5rem 1rem',
              ...(activeTab !== tab.id ? { color: direction.color, border: `1px solid ${direction.color}33` } : {}),
            }}
          >
            <tab.icon size={16} /> {tab.label}
          </button>
        ))}
      </div>

      {/* ============ OVERVIEW TAB ============ */}
      {activeTab === 'overview' && (
        <div className="fade-in">
          {/* Direction Info */}
          <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '1.25rem' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: direction.color }}>
              <Target size={18} /> Yo'nalish haqida
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
              {direction.responsibilities.map((r, i) => (
                <span key={i} style={{
                  fontSize: '0.85rem',
                  background: direction.bgGradient,
                  color: direction.color,
                  padding: '0.3rem 0.8rem',
                  borderRadius: '999px',
                  border: `1px solid ${direction.color}22`,
                }}>
                  {r}
                </span>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: direction.color }}>
              <Activity size={18} /> So'nggi faoliyatlar
            </h4>
            {allActivities.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '1rem' }}>
                Bu yo'nalish bo'yicha hali faoliyatlar yo'q.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {allActivities.slice(0, 10).map((act, i) => {
                  const user = users.find(u => u.id === act.userId);
                  return (
                    <div key={act.id || i} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.6rem 0.75rem',
                      background: 'var(--background)',
                      borderRadius: '0.5rem',
                      borderLeft: `3px solid ${direction.color}`,
                    }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center', flexWrap: 'wrap' }}>
                          <strong style={{ fontSize: '0.85rem', color: direction.color }}>{user?.name || 'Noma\'lum'}</strong>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{act.activityType}</span>
                        </div>
                        <p style={{ margin: '0.1rem 0 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          {act.description || ''}
                        </p>
                        <p style={{ margin: '0.05rem 0 0 0', fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                          <Clock size={10} style={{ verticalAlign: 'middle', marginRight: '0.15rem' }} />
                          {formatDate(act.createdAt)}
                        </p>
                      </div>
                      {act.coinsAwarded > 0 && (
                        <div style={{ background: `${direction.color}15`, color: direction.color, fontSize: '0.78rem', fontWeight: 600, padding: '0.2rem 0.5rem', borderRadius: '0.35rem', whiteSpace: 'nowrap' }}>
                          +{act.coinsAwarded}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============ ACTIVITIES TAB ============ */}
      {activeTab === 'activities' && (
        <div className="fade-in">
          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: direction.color }}>
              <Lightbulb size={18} /> AI tavsiya qilgan faoliyatlar
            </h4>
            {activityIdeas.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '1rem' }}>
                Faoliyat ma'lumotlari mavjud emas.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {activityIdeas.map((item, idx) => (
                  <div key={idx} style={{
                    background: 'var(--background)',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    border: '1px solid var(--border)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                      <span style={{ fontSize: '1.3rem' }}>{item.icon || '💡'}</span>
                      <p style={{ fontWeight: 600, margin: 0, fontSize: '0.95rem', color: direction.color }}>
                        {item.category || item.label || 'Faoliyat'}
                      </p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                      {(item.ideas || []).map((idea, i) => (
                        <div key={i} style={{
                          display: 'flex',
                          gap: '0.5rem',
                          alignItems: 'flex-start',
                          fontSize: '0.85rem',
                          color: 'var(--text-secondary)',
                          padding: '0.2rem 0',
                        }}>
                          <CheckCircle size={12} style={{ color: direction.color, flexShrink: 0, marginTop: '0.3rem' }} />
                          <span>{typeof idea === 'string' ? idea : idea?.title || ''}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============ QUOTES TAB ============ */}
      {activeTab === 'quotes' && (
        <div className="fade-in">
          {/* Add Quote Form */}
          <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '1.25rem' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: direction.color }}>
              <Quote size={18} /> Yangi iqtibos qo'shish
            </h4>
            <form onSubmit={handleAddQuote} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <input
                type="text"
                className="input-field"
                placeholder="Yangi iqtibos matnini kiriting"
                value={newQuote}
                onChange={e => setNewQuote(e.target.value)}
                style={{ flex: 1, minWidth: '200px' }}
                required
              />
              <button type="submit" className="btn btn-primary" style={{ gap: '0.35rem' }}>
                <Sparkles size={16} /> Qo'shish
              </button>
            </form>
          </div>

          {/* AI Quotes */}
          {aiQuotes.length > 0 && (
            <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '1.25rem' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: direction.color }}>
                <Sparkles size={18} /> AI iqtiboslari
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {aiQuotes.map((q, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    gap: '0.6rem',
                    alignItems: 'flex-start',
                    padding: '0.5rem 0.75rem',
                    background: direction.bgGradient,
                    borderRadius: '0.5rem',
                    border: `1px solid ${direction.color}22`,
                  }}>
                    <Quote size={14} style={{ color: direction.color, flexShrink: 0, marginTop: '0.15rem' }} />
                    <span style={{ fontSize: '0.88rem', fontStyle: 'italic', color: direction.color }}>"{q}"</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Custom Quotes */}
          {customQuotes.length > 0 && (
            <div className="glass-panel" style={{ padding: '1.25rem' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: direction.color }}>
                <Star size={18} /> Qo'shilgan iqtiboslar
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {customQuotes.map((q, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    gap: '0.6rem',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    padding: '0.5rem 0.75rem',
                    background: 'var(--background)',
                    borderRadius: '0.5rem',
                    border: '1px solid var(--border)',
                  }}>
                    <span style={{ fontSize: '0.88rem', fontStyle: 'italic', flex: 1 }}>"{q.text}"</span>
                    <button
                      className="btn btn-danger"
                      style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem', flexShrink: 0 }}
                      onClick={() => handleDeleteQuote(i)}
                    >
                      O'chirish
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============ GUIDE TAB ============ */}
      {activeTab === 'guide' && (
        <div className="fade-in">
          {guides ? (
            <>
              {/* General Tips */}
              <div className="glass-panel" style={{
                padding: '1.25rem',
                marginBottom: '1.25rem',
                background: direction.bgGradient,
              }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: direction.color }}>
                  <Star size={18} /> Umumiy tavsiyalar
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {(guides.general || []).map((tip, i) => (
                    <div key={i} style={{
                      display: 'flex',
                      gap: '0.6rem',
                      alignItems: 'flex-start',
                      fontSize: '0.88rem',
                      color: direction.color,
                      padding: '0.4rem 0',
                      borderBottom: i < (guides.general?.length || 0) - 1 ? `1px solid ${direction.color}22` : 'none',
                    }}>
                      <Star size={14} style={{ color: direction.color, flexShrink: 0, marginTop: '0.2rem' }} />
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Steps */}
              <div className="glass-panel" style={{ padding: '1.25rem' }}>
                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: direction.color }}>
                  <List size={18} /> Bosqichma-bosqich qo'llanma
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {(guides.steps || []).map((step, i) => (
                    <div key={i} style={{
                      display: 'flex',
                      gap: '0.75rem',
                      alignItems: 'flex-start',
                      padding: '0.6rem 0.75rem',
                      borderRadius: '0.5rem',
                      background: i % 2 === 0 ? 'var(--background)' : 'transparent',
                    }}>
                      <div style={{
                        background: direction.color,
                        color: 'white',
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        flexShrink: 0,
                        marginTop: '0.1rem',
                      }}>
                        {i + 1}
                      </div>
                      <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                        {step.replace(/^\d+-qadam:\s*/i, '')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="glass-panel" style={{ textAlign: 'center', padding: '2rem' }}>
              <BookTemplate size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
              <p style={{ color: 'var(--text-secondary)' }}>Qo'llanma ma'lumotlari mavjud emas.</p>
            </div>
          )}
        </div>
      )}

      {/* ============ USERS TAB ============ */}
      {activeTab === 'users' && (
        <div className="fade-in">
          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: direction.color }}>
              <Users size={18} /> {direction.name} yo'nalishidagi ishtirokchilar
            </h4>
            {directionUsers.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '1rem' }}>
                Bu yo'nalish bo'yicha hali ishtirokchilar yo'q.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {directionUsers.sort((a, b) => {
                  const aCoins = allActivities.filter(act => act.userId === a.id).reduce((s, act) => s + (act.coinsAwarded || 0), 0);
                  const bCoins = allActivities.filter(act => act.userId === b.id).reduce((s, act) => s + (act.coinsAwarded || 0), 0);
                  return bCoins - aCoins;
                }).map((user, i) => {
                  const userActivities = allActivities.filter(act => act.userId === user.id);
                  const userCoins = userActivities.reduce((s, act) => s + (act.coinsAwarded || 0), 0);
                  return (
                    <div key={user.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.6rem 0.75rem',
                      background: i % 2 === 0 ? 'var(--background)' : 'transparent',
                      borderRadius: '0.5rem',
                    }}>
                      <div style={{
                        background: direction.color,
                        color: 'white',
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                      }}>
                        {i + 1}
                      </div>
                      <div style={{ flex: 1 }}>
                        <strong style={{ fontSize: '0.9rem' }}>{user.name}</strong>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>{user.mahalla}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          {userActivities.length} ta faoliyat
                        </span>
                        {userCoins > 0 && (
                          <div style={{ background: `${direction.color}15`, color: direction.color, fontSize: '0.8rem', fontWeight: 600, padding: '0.2rem 0.6rem', borderRadius: '0.35rem' }}>
                            {userCoins} tanga
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============ VIDEOS TAB ============ */}
      {activeTab === 'videos' && (
        <div className="fade-in">
          {/* Add Video Form */}
          <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '1.25rem' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: direction.color }}>
              <Plus size={18} /> Yangi video dars qo'shish
            </h4>
            {error && (
              <div style={{ color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '0.75rem', padding: '0.5rem', background: 'var(--danger-bg)', borderRadius: '0.5rem' }}>
                {error}
              </div>
            )}
            <form onSubmit={handleAddVideo} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <input
                type="text"
                className="input-field"
                placeholder="Video dars sarlavhasi"
                value={newVideoTitle}
                onChange={e => setNewVideoTitle(e.target.value)}
                required
              />
              <input
                type="text"
                className="input-field"
                placeholder="Qisqacha tavsif (ixtiyoriy)"
                value={newVideoDesc}
                onChange={e => setNewVideoDesc(e.target.value)}
              />
              <input
                type="url"
                className="input-field"
                placeholder="YouTube video URL (masalan: https://youtube.com/watch?v=...)"
                value={newVideoUrl}
                onChange={e => setNewVideoUrl(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary" disabled={videoLoading} style={{ alignSelf: 'flex-start', gap: '0.35rem' }}>
                <Plus size={16} /> {videoLoading ? "Qo'shilmoqda..." : "Video dars qo'shish"}
              </button>
            </form>
          </div>

          {/* Video Lessons List */}
          <div className="glass-panel" style={{ padding: '1.25rem' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: direction.color }}>
              <Video size={18} /> Video darslar ({videos.length})
            </h4>
            {videos.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '1rem' }}>
                Hali video darslar yo'q. Yuqoridagi forma orqali yangi video dars qo'shing.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {videos.map((video) => (
                  <div key={video.id} style={{
                    display: 'flex',
                    gap: '1rem',
                    padding: '1rem',
                    background: 'var(--background)',
                    borderRadius: '0.75rem',
                    border: '1px solid var(--border)',
                  }}>
                    <div style={{
                      width: '160px',
                      height: '90px',
                      borderRadius: '0.5rem',
                      overflow: 'hidden',
                      flexShrink: 0,
                      background: '#000',
                      position: 'relative',
                    }}>
                      {video.videoUrl ? (
                        <iframe
                          src={video.videoUrl.replace('watch?v=', 'embed/').replace('youtu.be/', 'youtube.com/embed/')}
                          title={video.title}
                          style={{ width: '100%', height: '100%', border: 'none' }}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#666' }}>
                          <Video size={32} />
                        </div>
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}>
                        <h5 style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', color: direction.color }}>
                          {video.title}
                        </h5>
                        <button
                          className="btn btn-danger"
                          style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', flexShrink: 0 }}
                          onClick={() => handleDeleteVideo(video.id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      {video.description && (
                        <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          {video.description}
                        </p>
                      )}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <a
                          href={video.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ fontSize: '0.8rem', color: direction.color, opacity: 0.8 }}
                        >
                          YouTube'da ochish →
                        </a>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                          {new Date(video.createdAt).toLocaleDateString('uz-UZ', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
