import { useEffect, useState, useRef, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Coins, Upload, Video, CheckCircle, Loader, AlertCircle, Film, Brain, 
  Sparkles, BarChart3, Shield, Globe, GraduationCap, Leaf, BookMarked,
  TrendingUp, Target, ArrowRight, RefreshCw
} from 'lucide-react';
import { analyzeVideo, isAIAvailable } from './ai/VideoAnalyzer';
import { updateUserCoins, fetchUserStats, logActivity, getStoredUser, isAuthenticated } from './api';
import { ALL_DIRECTIONS, DIRECTION_MODULES } from './ai/index';

const DIRECTION_ICONS = {
  'jasorat': Shield,
  'ibrat': Globe,
  'ustoz': GraduationCap,
  'yashil-makon': Leaf,
  'mutolaa': BookMarked,
};

export default function Dashboard() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [user, setUser] = useState(null);
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [recentCoins, setRecentCoins] = useState(0);
  const [progress, setProgress] = useState(0);
  const [progressText, setProgressText] = useState('');
  const [aiResult, setAiResult] = useState(null);
  const [aiStatus, setAiStatus] = useState(null);
  const [aiInfo, setAiInfo] = useState('');
  const [directionStats, setDirectionStats] = useState([]);
  const [totalActivities, setTotalActivities] = useState(0);
  const [suggestions, setSuggestions] = useState({});
  const [loadingStats, setLoadingStats] = useState(true);
  const [activeDirection, setActiveDirection] = useState(null);

  // Check AI availability
  useEffect(() => {
    setAiStatus('loading');
    isAIAvailable().then((status) => {
      setAiStatus(status.available ? 'ready' : 'unavailable');
      setAiInfo(status.backendInfo);
    });
  }, []);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/register');
    } else {
      const parsed = getStoredUser();
      if (parsed) {
        setUser(parsed);
        setActiveDirection(parsed.direction || null);
        loadUserStats(parsed.id);
      }
    }
  }, [navigate]);

  // Load random quotes from AI modules
  useEffect(() => {
    const newSuggestions = {};
    for (const [id, mod] of Object.entries(DIRECTION_MODULES)) {
      if (mod.getRandomQuote) {
        newSuggestions[id] = mod.getRandomQuote();
      }
    }
    setSuggestions(newSuggestions);
  }, []);

  const loadUserStats = async (userId) => {
    setLoadingStats(true);
    try {
      const stats = await fetchUserStats(userId);
      if (stats) {
        setDirectionStats(stats.directionStats || []);
        setTotalActivities(stats.totalActivities || 0);
      }
    } catch {
      // silent
    } finally {
      setLoadingStats(false);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setMessage('');
      setAiResult(null);
    }
  };

  const handleUpload = useCallback(async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage("Iltimos, video faylni tanlang!");
      setMessageType('error');
      return;
    }

    setAnalyzing(true);
    setMessage('');
    setMessageType('');
    setAiResult(null);
    setProgress(0);
    setProgressText('');

    try {
      const result = await analyzeVideo(file, (pct, text) => {
        setProgress(pct);
        setProgressText(text || '');
      });

      const coinsAwarded = result.coinsAwarded;
      const updatedUser = await updateUserCoins(user.id, coinsAwarded);
      setUser(updatedUser);

      // Log activities for ALL matched directions
      if (result.isEcoFriendly) {
        // Log primary activity
        const primaryDir = user.direction || 'yashil-makon';
        await logActivity(user.id, primaryDir, 'video_upload', result.actionLabel, coinsAwarded);
        
        // Log direction bonuses for other matched directions
        if (result.directionResults && result.directionResults.length > 0) {
          for (const dr of result.directionResults) {
            if (dr.direction !== primaryDir && dr.bonusCoins > 0) {
              await logActivity(user.id, dr.direction, 'ai_detected', result.actionLabel, dr.bonusCoins);
            }
          }
        }
      }

      loadUserStats(user.id);
      setAiResult(result);
      setRecentCoins(coinsAwarded);
      
      if (result.isEcoFriendly) {
        const dirBonusStr = result.directionResults?.filter(d => d.direction !== primaryDir).map(d => {
          const labels = { jasorat: '🔱 Jasorat', ibrat: '🌍 Ibrat', ustoz: '🎓 Ustoz', mutolaa: '📚 Mutolaa' };
          return `${labels[d.direction] || d.direction}+${d.bonusCoins}`;
        }).join(' ');
        const bonusPart = dirBonusStr ? ` (${dirBonusStr})` : '';
        setMessage(`🌿 Video tahlil qilindi! ${result.actionLabel} Sizga ${coinsAwarded} tanga berildi.${bonusPart}`);
      } else {
        setMessage(`❌ Video tahlil qilindi. ${result.actionLabel}`);
      }
      setMessageType(result.isEcoFriendly ? 'success' : 'info');
      setFile(null);
      setAnalyzing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      console.error('AI analysis error:', err);
      setMessage(`❌ ${err.message || 'Tahlil jarayonida xatolik yuz berdi.'}`);
      setMessageType('error');
      setAnalyzing(false);
      setProgress(0);
      setProgressText('');
    }
  }, [file, user]);

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const refreshSuggestions = () => {
    const newSuggestions = {};
    for (const [id, mod] of Object.entries(DIRECTION_MODULES)) {
      if (mod.getRandomQuote) newSuggestions[id] = mod.getRandomQuote();
    }
    setSuggestions(newSuggestions);
  };

  if (!user) return (
    <div style={{ textAlign: 'center', marginTop: '4rem', padding: '2rem' }}>
      <Loader size={32} className="pulse" style={{ color: 'var(--primary)' }} />
      <p style={{ marginTop: '1rem' }}>Yuklanmoqda...</p>
    </div>
  );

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
              {ALL_DIRECTIONS.map(dir => {
                const Icon = DIRECTION_ICONS[dir.id] || Leaf;
                const isActive = activeDirection === dir.id;
                return (
                  <button
                    key={dir.id}
                    className="direction-quick-btn"
                    style={{
                      borderColor: dir.color,
                      width: '100%',
                      justifyContent: 'flex-start',
                      padding: '0.7rem 1rem',
                      background: isActive ? dir.bgGradient : undefined,
                      color: isActive ? dir.color : undefined,
                    }}
                    onClick={() => setActiveDirection(isActive ? null : dir.id)}
                    onMouseEnter={e => {
                      if (!isActive) {
                        e.currentTarget.style.background = dir.bgGradient;
                        e.currentTarget.style.color = dir.color;
                        e.currentTarget.style.transform = 'translateX(4px)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        e.currentTarget.style.background = '';
                        e.currentTarget.style.color = '';
                        e.currentTarget.style.transform = '';
                      }
                    }}
                  >
                    <Icon size={18} color={dir.color} />
                    <span style={{ fontWeight: 600 }}>{dir.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* O'ng — Asosiy kontent */}
        <div className="layout-content">
          {/* Header */}
          <div style={{ 
            display: 'flex', 
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between', 
            alignItems: 'center', 
            gap: '1rem',
            marginBottom: '1rem'
          }} className="fade-in">
            <div>
              <h2 style={{ margin: 0 }}>Xush kelibsiz, {user.name}! 👋</h2>
              <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                🏘️ {user.mahalla || 'Mahalla kiritilmagan'} · {totalActivities} ta faoliyat
              </p>
              {user.direction && (() => {
                const dir = ALL_DIRECTIONS.find(d => d.id === user.direction);
                if (!dir) return null;
                const Icon = DIRECTION_ICONS[dir.id] || Leaf;
                return (
                  <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '999px',
                      background: `${dir.color}15`,
                      border: `1px solid ${dir.color}33`,
                      color: dir.color,
                      fontWeight: 600,
                    }}>
                      <Icon size={13} />
                      {dir.name}
                    </span>
                  </p>
                );
              })()}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <div className="glass-panel" style={{ 
                padding: '0.4rem 0.8rem', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.4rem',
                fontSize: '0.8rem'
              }}>
                <Brain size={14} style={{ color: aiStatus === 'ready' ? 'var(--primary)' : aiStatus === 'loading' ? '#f59e0b' : '#ef4444' }} />
                <span style={{ color: 'var(--text-secondary)' }}>
                  AI: {aiStatus === 'ready' ? '✅ Tayyor' : aiStatus === 'loading' ? '⏳ Yuklanmoqda...' : '❌ Mavjud emas'}
                </span>
              </div>
              <div className="glass-panel" style={{ 
                padding: '0.6rem 1rem', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
                flexShrink: 0
              }}>
                <Coins color="#d97706" />
                <strong style={{ fontSize: '1.1rem', color: '#92400e' }}>{user.coins} Tanga</strong>
              </div>
            </div>
          </div>

          {analyzing && (
            <div style={{ marginBottom: '1rem' }}>
              <div className="progress-bar" style={{ marginBottom: '0.35rem' }}>
                <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {progressText || 'AI tahlil qilmoqda...'}
                </span>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary-dark)' }}>{progress}%</span>
              </div>
            </div>
          )}

          <form onSubmit={handleUpload}>
            <div className={`file-input-wrapper ${file ? 'has-file' : ''}`}>
              <input ref={fileInputRef} type="file" accept="video/*" onChange={handleFileChange} disabled={analyzing} />
              <div className="file-input-label" style={{ minHeight: '56px', padding: '0.65rem' }}>
                {file ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem' }}>
                    <Film size={16} /> {file.name} ({formatFileSize(file.size)})
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem' }}>
                    <Upload size={16} /> Videoni tanlang
                  </span>
                )}
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', gap: '0.35rem', fontSize: '0.85rem', padding: '0.6rem 1rem' }} disabled={!file || analyzing}>
              {analyzing ? <><Loader size={15} className="pulse" /> AI tahlil qilmoqda...</> : <><Sparkles size={15} /> AI bilan tahlil qilish</>}
            </button>
          </form>

          {message && (
            <div className="toast" style={{ marginTop: '0.75rem', padding: '0.65rem', borderRadius: '0.5rem', background: messageType === 'success' ? 'var(--primary-light)' : messageType === 'info' ? '#fffbeb' : '#fef2f2', color: messageType === 'success' ? 'var(--primary-dark)' : messageType === 'info' ? '#92400e' : '#991b1b', textAlign: 'center', display: 'flex', alignItems: 'center', gap: '0.35rem', justifyContent: 'center', fontSize: '0.82rem' }}>
              {messageType === 'success' ? <CheckCircle size={15} /> : <AlertCircle size={15} />}
              {message}
            </div>
          )}

          {aiResult && (
            <div className="toast" style={{ marginTop: '0.75rem', borderRadius: '0.75rem', background: 'var(--surface)', border: '1px solid var(--border)', fontSize: '0.82rem', overflow: 'hidden' }}>
              {/* Header */}
              <div style={{ background: aiResult.isEcoFriendly ? 'linear-gradient(135deg, var(--primary-light), rgba(99,102,241,0.12))' : '#fee2e2', padding: '0.7rem', textAlign: 'center', borderBottom: '1px solid var(--border)' }}>
                <p style={{ fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem', justifyContent: 'center', color: aiResult.isEcoFriendly ? 'var(--primary-dark)' : '#991b1b', fontSize: '0.88rem' }}>
                  {aiResult.isEcoFriendly ? '🌿 Ekologik faoliyat tasdiqlandi!' : '❌ Ekologik faoliyat aniqlanmadi'}
                </p>
                {aiResult.isEcoFriendly && (
                  <p style={{ margin: '0.2rem 0 0 0', fontWeight: 600, fontSize: '1.1rem', color: 'var(--primary-dark)' }}>
                    +{recentCoins} tanga 🪙
                  </p>
                )}
              </div>
              
              <div style={{ padding: '0.65rem' }}>
                {/* Quality score */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Tahlil sifati</span>
                  <div style={{ flex: 1, height: '5px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: `${aiResult.analysisQuality || 0}%`, height: '100%', background: `linear-gradient(90deg, #ef4444, #f59e0b, ${aiResult.analysisQuality > 70 ? 'var(--primary)' : '#f59e0b'})`, borderRadius: '3px' }} />
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '0.8rem', color: aiResult.analysisQuality > 70 ? 'var(--primary)' : aiResult.analysisQuality > 40 ? '#f59e0b' : '#ef4444' }}>{aiResult.analysisQuality || 0}%</span>
                </div>

                {/* Key metrics grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.3rem', marginBottom: '0.5rem' }}>
                  <div style={{ background: 'var(--background)', padding: '0.35rem', borderRadius: '0.35rem', textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)' }}>📽 Kadrlar</span>
                    <strong style={{ fontSize: '0.9rem' }}>{aiResult.totalFramesAnalyzed}</strong>
                  </div>
                  <div style={{ background: 'var(--background)', padding: '0.35rem', borderRadius: '0.35rem', textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)' }}>🎯 Obyektlar</span>
                    <strong style={{ fontSize: '0.9rem' }}>{aiResult.uniqueObjectsDetected}</strong>
                  </div>
                  <div style={{ background: 'var(--background)', padding: '0.35rem', borderRadius: '0.35rem', textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)' }}>🏃 Harakat</span>
                    <strong style={{ fontSize: '0.9rem' }}>{aiResult.motionScore || 0}%</strong>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.3rem', marginBottom: '0.5rem' }}>
                  <div style={{ background: 'var(--background)', padding: '0.35rem', borderRadius: '0.35rem', textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)' }}>🍃 Yashillik</span>
                    <strong style={{ fontSize: '0.9rem', color: 'var(--primary)' }}>{aiResult.greenRatio || 0}%</strong>
                  </div>
                  <div style={{ background: 'var(--background)', padding: '0.35rem', borderRadius: '0.35rem', textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)' }}>⚡ Intensivlik</span>
                    <strong style={{ fontSize: '0.9rem' }}>{aiResult.activityIntensity || 0}%</strong>
                  </div>
                  <div style={{ background: 'var(--background)', padding: '0.35rem', borderRadius: '0.35rem', textAlign: 'center' }}>
                    <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)' }}>🌿 Eco Score</span>
                    <strong style={{ fontSize: '0.9rem', color: aiResult.ecoScore > 70 ? 'var(--primary)' : aiResult.ecoScore > 40 ? '#f59e0b' : '#ef4444' }}>{aiResult.ecoScore || 0}</strong>
                  </div>
                </div>

                {/* Direction bonuses */}
                {aiResult.directionResults && aiResult.directionResults.length > 0 && (
                  <div style={{ marginBottom: '0.4rem' }}>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>🎯 Yo'nalish bonuslari</span>
                    <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                      {aiResult.directionResults.map((dr, i) => {
                        const labels = { 'yashil-makon': '🌿 Yashil makon', jasorat: '🔱 Jasorat', ibrat: '🌍 Ibrat', ustoz: '🎓 Ustoz', mutolaa: '📚 Mutolaa' };
                        const colors = { 'yashil-makon': '#10b981', jasorat: '#dc2626', ibrat: '#2563eb', ustoz: '#7c3aed', mutolaa: '#d97706' };
                        return (
                          <span key={i} style={{ fontSize: '0.7rem', background: 'var(--background)', padding: '0.2rem 0.45rem', borderRadius: '999px', border: `1px solid ${colors[dr.direction] || 'var(--border)'}`, color: colors[dr.direction] || 'var(--text-primary)' }}>
                            {labels[dr.direction] || dr.direction} +{dr.bonusCoins}🪙
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Detection details */}
                {aiResult.detailedDetections && aiResult.detailedDetections.length > 0 && (
                  <div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.2rem' }}>🔍 Aniqlangan obyektlar</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                      {aiResult.detailedDetections.slice(0, 5).map((d, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', background: '#f8fafc', padding: '0.2rem 0.4rem', borderRadius: '0.25rem' }}>
                          <span>{d.class}</span>
                          <span style={{ color: 'var(--text-muted)' }}>{d.confidence}% · {d.persistence}% vaqt</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

        {/* Right: AI Suggestions */}
        <div className="glass-panel fade-in fade-in-delay-2">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem' }}>
              <Sparkles size={20} /> AI Tavsiyalar
            </h3>
            <button className="btn btn-ghost" onClick={refreshSuggestions} style={{ padding: '0.25rem 0.5rem', fontSize: '0.78rem' }}>
              <RefreshCw size={13} /> Yangilash
            </button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {ALL_DIRECTIONS.map(dir => {
              const quote = suggestions[dir.id];
              return (
                <div key={dir.id} style={{ background: dir.bgGradient, borderRadius: '0.5rem', padding: '0.6rem 0.75rem', borderLeft: `3px solid ${dir.color}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.15rem' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 600, color: dir.color }}>{dir.icon} {dir.name}</span>
                  </div>
                  {quote && <p style={{ margin: 0, fontSize: '0.78rem', fontStyle: 'italic', color: 'var(--text-secondary)' }}>"{quote}"</p>}
                </div>
              );
            })}
          </div>

          <Link to="/yonalishlar" className="btn btn-primary" style={{ width: '100%', marginTop: '0.75rem', gap: '0.35rem', fontSize: '0.85rem', padding: '0.6rem 1rem' }}>
            <Sparkles size={15} /> Barcha yo'nalishlardagi AI yordamchilar <ArrowRight size={15} />
          </Link>
        </div>

      {/* Active Direction Detail */}
      {activeDirection && (() => {
        const dir = ALL_DIRECTIONS.find(d => d.id === activeDirection);
        if (!dir) return null;
        const stat = directionStats.find(s => s.direction === dir.id);
        const Icon = DIRECTION_ICONS[dir.id] || Leaf;
        return (
          <div className="toast fade-in" style={{ marginTop: '1.5rem' }}>
            <div className="glass-panel" style={{ background: dir.bgGradient, borderTop: `3px solid ${dir.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '46px', height: '46px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.7)', border: `2px solid ${dir.color}` }}>
                    <Icon size={22} color={dir.color} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, color: dir.color, fontSize: '1.1rem' }}>{dir.icon} {dir.name}</h3>
                    <p style={{ margin: '0.1rem 0 0 0', fontSize: '0.78rem', color: dir.color, opacity: 0.7 }}>{dir.title}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'block' }}>Tangalar</span>
                    <strong style={{ color: dir.color, fontSize: '1.1rem' }}>{stat?.coins || 0}</strong>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'block' }}>Faoliyatlar</span>
                    <strong style={{ color: dir.color, fontSize: '1.1rem' }}>{stat?.activities || 0}</strong>
                  </div>
                </div>
              </div>
              <p style={{ marginTop: '0.75rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{dir.description}</p>
              {suggestions[dir.id] && (
                <div style={{ marginTop: '0.5rem', padding: '0.65rem', background: 'rgba(255,255,255,0.7)', borderRadius: '0.5rem', textAlign: 'center', fontStyle: 'italic', fontSize: '0.85rem', color: dir.color }}>
                  "✨ {suggestions[dir.id]}"
                </div>
              )}
              <Link to="/yonalishlar" className="btn btn-secondary" style={{ marginTop: '0.75rem', gap: '0.35rem', fontSize: '0.82rem', padding: '0.5rem 0.9rem', color: dir.color, borderColor: dir.color }}>
                <Sparkles size={14} /> {dir.name} yo'nalishidagi AI imkoniyatlari <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        );
      })()}

      {/* Quick Links */}
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }} className="fade-in fade-in-delay-3">
        <Link to="/yonalishlar" className="btn btn-secondary" style={{ gap: '0.35rem', padding: '0.55rem 1.2rem', fontSize: '0.85rem' }}>
          <Sparkles size={15} /> Barcha yo'nalishlar
        </Link>
        <Link to="/rating" className="btn btn-secondary" style={{ gap: '0.35rem', padding: '0.55rem 1.2rem', fontSize: '0.85rem' }}>
          <TrendingUp size={15} /> Reyting
        </Link>
        <Link to="/" className="btn btn-secondary" style={{ gap: '0.35rem', padding: '0.55rem 1.2rem', fontSize: '0.85rem' }}>
          <Target size={15} /> Bosh sahifa
        </Link>
      </div>
        </div>{/* .layout-content */}
      </div>{/* .layout-two-col */}
    </div>
  );
}
