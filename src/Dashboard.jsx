import { useEffect, useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Coins, Upload, Video, CheckCircle, Loader, AlertCircle, Film, Brain, Sparkles, BarChart3 } from 'lucide-react';
import { analyzeVideo, isAIAvailable } from './ai/VideoAnalyzer';
import { updateUserCoins } from './api';

export default function Dashboard() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [user, setUser] = useState(null);
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' | 'error'
  const [recentCoins, setRecentCoins] = useState(0);
  const [progress, setProgress] = useState(0);
  const [progressText, setProgressText] = useState('');
  const [aiResult, setAiResult] = useState(null);
  const [aiStatus, setAiStatus] = useState(null); // 'loading' | 'ready' | 'unavailable'
  const [aiInfo, setAiInfo] = useState('');

  // Check AI availability on mount
  useEffect(() => {
    setAiStatus('loading');
    isAIAvailable().then((status) => {
      setAiStatus(status.available ? 'ready' : 'unavailable');
      setAiInfo(status.backendInfo);
    });
  }, []);

  useEffect(() => {
    const savedUser = localStorage.getItem('yashil_makon_user');
    if (!savedUser) {
      navigate('/register');
    } else {
      setUser(JSON.parse(savedUser));
    }
  }, [navigate]);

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
      // Run real AI analysis with progress callback
      const result = await analyzeVideo(file, (pct, text) => {
        setProgress(pct);
        setProgressText(text || '');
      });

      // Calculate coin reward
      const coinsAwarded = result.coinsAwarded;
      
      // Update user coins via API (falls back to localStorage)
      const updatedUser = await updateUserCoins(user.id, coinsAwarded);
      setUser(updatedUser);

      // Store AI result for display
      setAiResult(result);
      setRecentCoins(coinsAwarded);
      
      const ecoIcon = result.isEcoFriendly ? '🌿' : '❌';
      if (result.isEcoFriendly) {
        setMessage(`${ecoIcon} Video tahlil qilindi! ${result.actionLabel} Sizga ${coinsAwarded} tanga berildi.`);
      } else {
        setMessage(`${ecoIcon} Video tahlil qilindi. ${result.actionLabel}`);
      }
      setMessageType(result.isEcoFriendly ? 'success' : 'info');
      
      setFile(null);
      setAnalyzing(false);
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      console.error('AI analysis error:', err);
      setMessage(`❌ ${err.message || 'Tahlil jarayonida xatolik yuz berdi. Iltimos, qayta urinib ko\'ring.'}`);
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

  if (!user) return (
    <div style={{ textAlign: 'center', marginTop: '4rem', padding: '2rem' }}>
      <Loader size={32} className="pulse" style={{ color: 'var(--primary)' }} />
      <p style={{ marginTop: '1rem' }}>Yuklanmoqda...</p>
    </div>
  );

  return (
    <div className="container" style={{ padding: 'clamp(1.5rem, 4vw, 3rem) 1.5rem' }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between', 
        alignItems: 'center', 
        gap: '1rem',
        marginBottom: '2rem' 
      }} className="fade-in">
        <h2 style={{ margin: 0 }}>Xush kelibsiz, {user.name}!</h2>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {/* AI Status Badge */}
          <div className="glass-panel" style={{ 
            padding: '0.4rem 1rem', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.4rem',
            fontSize: '0.85rem'
          }}>
            <Brain size={16} style={{ color: aiStatus === 'ready' ? 'var(--primary)' : aiStatus === 'loading' ? '#f59e0b' : '#ef4444' }} />
            <span style={{ color: 'var(--text-secondary)' }}>
              AI: {aiStatus === 'ready' ? 'Tayyor' : aiStatus === 'loading' ? 'Yuklanmoqda...' : 'Mavjud emas'}
            </span>
          </div>
          <div className="glass-panel" style={{ 
            padding: '0.75rem 1.25rem', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            background: 'var(--primary-light)',
            flexShrink: 0
          }}>
            <Coins color="var(--primary-dark)" />
            <strong style={{ fontSize: '1.25rem', color: 'var(--primary-dark)' }}>
              {user.coins} Tanga
            </strong>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: 'clamp(1rem, 3vw, 2rem)' 
      }}>
        {/* Upload Panel */}
        <div className="glass-panel fade-in fade-in-delay-1">
          <h3 style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {analyzing ? <Brain size={22} className="pulse" /> : <Upload size={22} />} Video Yuklash va AI Tahlil
          </h3>
          <p style={{ marginBottom: '1.25rem', fontSize: '0.95rem' }}>
            Daraxt ekkaningiz, gul sug'organingiz yoki hududni tozalaganingiz aks etgan videoni yuklang. 
            <strong> Sun'iy intellekt (COCO-SSD)</strong> videongizni tahlil qilib, bajargan ishingizga qarab tanga beradi!
          </p>

          {/* AI Progress Bar (visible during analysis) */}
          {analyzing && (
            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ 
                width: '100%', 
                height: '8px', 
                background: 'var(--border)', 
                borderRadius: '4px',
                overflow: 'hidden',
                marginBottom: '0.5rem'
              }}>
                <div style={{ 
                  width: `${progress}%`, 
                  height: '100%', 
                  background: 'linear-gradient(90deg, var(--primary), var(--primary-dark))',
                  borderRadius: '4px',
                  transition: 'width 0.3s ease'
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  <Loader size={14} style={{ verticalAlign: 'middle', marginRight: '0.35rem' }} className="pulse" />
                  {progressText || 'Tahlil qilinmoqda...'}
                </span>
                <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--primary-dark)' }}>
                  {progress}%
                </span>
              </div>
            </div>
          )}

          <form onSubmit={handleUpload}>
            <div className={`file-input-wrapper ${file ? 'has-file' : ''}`}>
              <input 
                ref={fileInputRef}
                type="file" 
                accept="video/*" 
                onChange={handleFileChange}
                disabled={analyzing}
              />
              <div className="file-input-label">
                {file ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                    <Film size={20} />
                    {file.name} ({formatFileSize(file.size)})
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Upload size={20} />
                    Videoni tanlash uchun bosing
                  </span>
                )}
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', gap: '0.5rem' }} 
              disabled={!file || analyzing}
            >
              {analyzing ? (
                <><Loader size={18} className="pulse" /> AI tahlil qilmoqda...</>
              ) : (
                <><Sparkles size={18} /> Videoni AI bilan tahlil qilish</>
              )}
            </button>
          </form>
          
          {/* Message / Result */}
          {message && (
            <div className="toast" style={{ 
              marginTop: '1.25rem', 
              padding: '1rem', 
              borderRadius: '0.75rem', 
              background: messageType === 'success' ? 'var(--primary-light)' : '#fef2f2', 
              color: messageType === 'success' ? 'var(--primary-dark)' : '#991b1b', 
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              fontSize: '0.95rem'
            }}>
              {messageType === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
              {message}
            </div>
          )}

          {/* AI Analysis Details (visible after successful analysis) */}
          {aiResult && (
            <div className="toast" style={{ 
              marginTop: '1.25rem', 
              padding: '1rem', 
              borderRadius: '0.75rem', 
              background: 'var(--surface)', 
              border: '1px solid var(--border)'
            }}>
              <h4 style={{ fontSize: '0.95rem', margin: '0 0 0.75rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BarChart3 size={18} style={{ color: 'var(--primary)' }} /> 
                AI Tahlil Natijalari
              </h4>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.75rem', fontSize: '0.85rem' }}>
                <div style={{ background: 'var(--background)', padding: '0.5rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)', display: 'block' }}>Tahlil qilingan kadrlar</span>
                  <strong>{aiResult.totalFramesAnalyzed}</strong>
                </div>
                <div style={{ background: 'var(--background)', padding: '0.5rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)', display: 'block' }}>Nozik obyektlar</span>
                  <strong>{aiResult.uniqueObjectsDetected}</strong>
                </div>
                <div style={{ background: 'var(--background)', padding: '0.5rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)', display: 'block' }}>Ishonchlilik</span>
                  <strong>{aiResult.avgConfidence}%</strong>
                </div>
                <div style={{ background: 'var(--background)', padding: '0.5rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)', display: 'block' }}>Video davomiyligi</span>
                  <strong>{aiResult.videoDuration}s</strong>
                </div>
              </div>

              {aiResult.details && aiResult.details.length > 0 && (
                <div style={{ fontSize: '0.85rem' }}>
                  <p style={{ margin: '0 0 0.35rem 0', fontWeight: 600, color: 'var(--text-primary)' }}>Aniqlangan obyektlar:</p>
                  {aiResult.details.slice(0, 5).map((detail, i) => (
                    <p key={i} style={{ margin: '0.15rem 0', color: 'var(--text-secondary)' }}>
                      {detail}
                    </p>
                  ))}
                </div>
              )}

              <div style={{ 
                marginTop: '0.75rem', 
                padding: '0.5rem', 
                background: 'var(--primary-light)', 
                borderRadius: '0.5rem',
                textAlign: 'center',
                fontSize: '0.85rem',
                color: 'var(--primary-dark)'
              }}>
                {aiResult.isEcoFriendly ? '🌿 Ekologik faoliyat aniqlandi!' : '❌ Tabiatga oid faoliyat aniqlanmadi'}
              </div>
            </div>
          )}
        </div>

        {/* Activity Panel */}
        <div className="glass-panel fade-in fade-in-delay-2">
          <h3 style={{ marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Video size={22} /> Oxirgi Faoliyat
          </h3>
          {recentCoins > 0 ? (
            <div>
              <div style={{
                background: 'linear-gradient(135deg, var(--primary-light), var(--primary))',
                borderRadius: '0.75rem',
                padding: '1.25rem',
                textAlign: 'center',
                marginBottom: '1rem'
              }}>
                <Sparkles size={24} style={{ color: 'white', marginBottom: '0.5rem' }} />
                <p style={{ fontSize: '1rem', margin: 0, color: 'white' }}>
                  Tabriklaymiz! Siz oxirgi videongiz orqali 
                  <strong style={{ color: 'white', fontSize: '1.5rem', display: 'block', marginTop: '0.5rem' }}>
                    +{recentCoins} Tanga
                  </strong>
                  yutib oldingiz.
                </p>
              </div>
              
              {aiResult && (
                <div style={{ marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                  <p style={{ fontWeight: 500, marginBottom: '0.25rem' }}>{aiResult.actionLabel}</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    AI model: COCO-SSD (MobileNet-v2) — {aiInfo || 'TensorFlow.js'}
                  </p>
                </div>
              )}
              
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Qancha ko'p tabiatga g'amxo'rlik qilsangiz, reytingda shuncha yuqoriga ko'tarilasiz 
                va 1, 2, 3-o'rinlar uchun mo'ljallangan maxsus sovg'alarni yutib olish imkoniyatiga ega bo'lasiz.
              </p>
            </div>
          ) : aiResult ? (
            <div>
              <div style={{
                background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                borderRadius: '0.75rem',
                padding: '1.25rem',
                textAlign: 'center',
                marginBottom: '1rem'
              }}>
                <Brain size={24} style={{ color: 'white', marginBottom: '0.5rem' }} />
                <p style={{ fontSize: '1rem', margin: 0, color: 'white' }}>
                  Kechirasiz, videongiz ekologik faoliyatga oid emas.
                  <strong style={{ color: 'white', fontSize: '1.5rem', display: 'block', marginTop: '0.5rem' }}>
                    0 Tanga
                  </strong>
                  Tabiatga oid video yuklab, tanga ishlang!
                </p>
              </div>
              
              <div style={{ marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                <p style={{ fontWeight: 500, marginBottom: '0.25rem' }}>{aiResult.actionLabel}</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  AI model: COCO-SSD (MobileNet-v2) — {aiInfo || 'TensorFlow.js'}
                </p>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
              <Brain size={40} style={{ color: 'var(--border)', marginBottom: '0.75rem' }} />
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                Hozircha faoliyat yo'q. Birinchi videongizni yuklang va AI tahlil qilsin!
              </p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                AI holati: {aiStatus === 'ready' ? '✅ Tayyor' : aiStatus === 'loading' ? '⏳ Yuklanmoqda...' : '❌ Mavjud emas'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
