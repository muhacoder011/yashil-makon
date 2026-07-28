import { useState, useEffect } from 'react';
import { Sparkles, Lightbulb, Quote, Search, ArrowRight, BookOpen, Globe, GraduationCap, Leaf, Shield, BookMarked } from 'lucide-react';
import { ALL_DIRECTIONS, DIRECTION_MODULES, analyzeTextAcrossDirections, getRandomActivitySuggestion } from './ai/index';

const ICON_MAP = {
  'jasorat': Shield,
  'ibrat': Globe,
  'ustoz': GraduationCap,
  'yashil-makon': Leaf,
  'mutolaa': BookMarked,
};

const DIRECTION_TITLES = {
  'jasorat': '"Jasorat" yo\'nalish sardori',
  'ibrat': '"Ibrat farzandlari" yo\'nalish sardori',
  'ustoz': '"Ustoz Al" yo\'nalish sardori',
  'yashil-makon': '"Yashil makon" yo\'nalish sardori',
  'mutolaa': '"Mutolaa" yo\'nalish sardori',
};

function DirectionCard({ direction, onSelect }) {
  const Icon = ICON_MAP[direction.id] || Leaf;

  return (
    <div
      className="glass-panel"
      style={{
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        borderTop: `4px solid ${direction.color}`,
        overflow: 'hidden',
      }}
      onClick={() => onSelect(direction)}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
        <div style={{
          background: direction.bgGradient,
          width: '56px',
          height: '56px',
          borderRadius: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon size={28} color={direction.color} />
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: 0, fontSize: '1.05rem', color: direction.color }}>
            {direction.icon} {direction.name}
          </h3>
          <p style={{ margin: '0.15rem 0 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            {direction.title}
          </p>
        </div>
      </div>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
        {direction.description}
      </p>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.35rem',
        marginBottom: '0.75rem',
      }}>
        {direction.responsibilities.slice(0, 3).map((r, i) => (
          <span key={i} style={{
            fontSize: '0.75rem',
            background: direction.bgGradient,
            color: direction.color,
            padding: '0.2rem 0.6rem',
            borderRadius: '999px',
            border: `1px solid ${direction.color}22`,
          }}>
            {r}
          </span>
        ))}
      </div>
      <div style={{ textAlign: 'right' }}>
        <span style={{ color: direction.color, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.35rem', justifyContent: 'flex-end' }}>
          AI yordamchini ochish <ArrowRight size={14} />
        </span>
      </div>
    </div>
  );
}

function DirectionDetail({ direction, onBack }) {
  const module = DIRECTION_MODULES[direction.id];
  const [activeTab, setActiveTab] = useState('overview');
  const [textInput, setTextInput] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [activityIdeas, setActivityIdeas] = useState(null);
  const [quote, setQuote] = useState('');

  useEffect(() => {
    setQuote(module?.getRandomQuote?.() || '');
    // Load initial activity ideas
    if (module?.getActivityIdeas) {
      setActivityIdeas(module.getActivityIdeas());
    } else if (module?.getEcoActivities) {
      setActivityIdeas(module.getEcoActivities());
    }
  }, [direction, module]);

  const handleRefreshQuote = () => {
    setQuote(module?.getRandomQuote?.() || '');
  };

  const handleRefreshIdeas = () => {
    if (module?.getActivityIdeas) {
      setActivityIdeas(module.getActivityIdeas());
    } else if (module?.getEcoActivities) {
      setActivityIdeas(module.getEcoActivities());
    }
  };

  const handleAnalyzeText = () => {
    if (!textInput.trim()) return;
    if (module?.analyzeText) {
      const result = module.analyzeText(textInput);
      setAnalysisResult(result);
    }
  };

  const getDetailContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div>
            {/* Quote */}
            <div style={{
              background: direction.bgGradient,
              borderRadius: '0.75rem',
              padding: '1.25rem',
              marginBottom: '1.25rem',
              textAlign: 'center',
              position: 'relative',
            }}>
              <Quote size={24} style={{ color: direction.color, opacity: 0.3, position: 'absolute', top: '0.5rem', left: '0.75rem' }} />
              <p style={{ fontStyle: 'italic', fontSize: '1.1rem', color: direction.color, margin: '0 0 0.5rem 0' }}>
                "{quote}"
              </p>
              <button className="btn btn-ghost" onClick={handleRefreshQuote} style={{ fontSize: '0.8rem', padding: '0.3rem 0.75rem' }}>
                <Sparkles size={14} /> Yangi iqtibos
              </button>
            </div>

            {/* AI Activity Ideas */}
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <Lightbulb size={18} style={{ color: direction.color }} />
              AI Tavsiya qilgan faoliyatlar
              <button className="btn btn-ghost" onClick={handleRefreshIdeas} style={{ marginLeft: 'auto', fontSize: '0.8rem', padding: '0.2rem 0.6rem' }}>
                <Sparkles size={12} /> Yangilash
              </button>
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {(Array.isArray(activityIdeas) ? activityIdeas : [activityIdeas]).filter(Boolean).map((item, idx) => (
                <div key={idx} style={{
                  background: 'var(--background)',
                  borderRadius: '0.75rem',
                  padding: '1rem',
                  border: '1px solid var(--border)',
                }}>
                  <p style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                    {item.icon || '💡'} {item.category || item.label || 'Faoliyat'}
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {(item.ideas || item.ideas || []).slice(0, 4).map((idea, i) => (
                      <li key={i} style={{ marginBottom: '0.25rem' }}>{idea.title || idea}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Responsibilities */}
            <h4 style={{ marginTop: '1.25rem', marginBottom: '0.75rem', fontSize: '0.95rem' }}>
              Vazifalar
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {direction.responsibilities.map((r, i) => (
                <span key={i} style={{
                  fontSize: '0.85rem',
                  background: direction.bgGradient,
                  color: direction.color,
                  padding: '0.35rem 0.8rem',
                  borderRadius: '999px',
                  border: `1px solid ${direction.color}33`,
                }}>
                  {r}
                </span>
              ))}
            </div>
          </div>
        );

      case 'analyze':
        return (
          <div>
            <h4 style={{ marginBottom: '0.75rem' }}>AI Matn Tahlili</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              Matn yozing va AI sizning matningiz {direction.name} yo'nalishiga qanchalik mos kelishini tahlil qilsin.
            </p>
            <textarea
              value={textInput}
              onChange={e => setTextInput(e.target.value)}
              placeholder="Matnni kiriting..."
              rows={4}
              style={{
                width: '100%',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                border: '1px solid var(--border)',
                background: 'var(--background)',
                color: 'var(--text-primary)',
                fontSize: '0.9rem',
                resize: 'vertical',
                fontFamily: 'inherit',
                marginBottom: '0.75rem',
              }}
            />
            <button
              className="btn btn-primary"
              onClick={handleAnalyzeText}
              disabled={!textInput.trim()}
              style={{ gap: '0.5rem', marginBottom: '1rem' }}
            >
              <Search size={16} /> Tahlil qilish
            </button>

            {analysisResult && (
              <div style={{
                background: 'var(--background)',
                borderRadius: '0.75rem',
                padding: '1rem',
                border: '1px solid var(--border)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                  <span style={{ fontWeight: 600 }}>Moslik balli:</span>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: analysisResult.score >= 50 ? 'var(--primary-light)' : '#fef2f2',
                    border: `3px solid ${analysisResult.score >= 50 ? 'var(--primary)' : '#ef4444'}`,
                    fontWeight: 700,
                    fontSize: '1.25rem',
                    color: analysisResult.score >= 50 ? 'var(--primary-dark)' : '#991b1b',
                  }}>
                    {analysisResult.score}%
                  </div>
                </div>

                {analysisResult.keywords && analysisResult.keywords.length > 0 && (
                  <div style={{ marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Topilgan kalit so'zlar: </span>
                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
                      {analysisResult.keywords.map((kw, i) => (
                        <span key={i} style={{
                          fontSize: '0.75rem',
                          background: direction.bgGradient,
                          color: direction.color,
                          padding: '0.15rem 0.5rem',
                          borderRadius: '999px',
                        }}>
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {analysisResult.suggestion && (
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                    {analysisResult.suggestion}
                  </p>
                )}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="container" style={{ padding: 'clamp(1.5rem, 4vw, 3rem) 1.5rem' }}>
      <button
        className="btn btn-ghost"
        onClick={onBack}
        style={{ marginBottom: '1rem', gap: '0.35rem' }}
      >
        ← Barcha yo'nalishlar
      </button>

      <div style={{
        background: direction.bgGradient,
        borderRadius: '1rem',
        padding: '1.5rem',
        marginBottom: '1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
          <div style={{ fontSize: '2.5rem' }}>{direction.icon}</div>
          <div>
            <h2 style={{ margin: 0, color: direction.color }}>{direction.name}</h2>
            <p style={{ margin: '0.15rem 0 0 0', color: direction.color, opacity: 0.8, fontSize: '0.9rem' }}>
              {DIRECTION_TITLES[direction.id]}
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {[
          { id: 'overview', label: 'AI tavsiyalar', icon: Lightbulb },
          { id: 'analyze', label: 'Matn tahlili', icon: Search },
        ].map(tab => (
          <button
            key={tab.id}
            className={`btn ${activeTab === tab.id ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab(tab.id)}
            style={{ gap: '0.35rem', fontSize: '0.9rem' }}
          >
            <tab.icon size={16} /> {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {getDetailContent()}
    </div>
  );
}

export default function Yonalishlar() {
  const [selectedDirection, setSelectedDirection] = useState(null);
  const [randomSuggestion, setRandomSuggestion] = useState(null);

  useEffect(() => {
    setRandomSuggestion(getRandomActivitySuggestion());
  }, []);

  if (selectedDirection) {
    return <DirectionDetail direction={selectedDirection} onBack={() => setSelectedDirection(null)} />;
  }

  return (
    <div className="container" style={{ padding: 'clamp(1.5rem, 4vw, 3rem) 1.5rem' }}>
      {/* Header */}
      <div className="fade-in" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1rem',
          boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)'
        }}>
          <Sparkles size={36} color="white" />
        </div>
        <h1 style={{ margin: '0 0 0.5rem 0' }}>Yo'nalishlar va AI</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '0.95rem' }}>
          Loyihaning 5 ta asosiy yo'nalishi bo'yicha AI yordamchilar. Har bir yo'nalish o'zining 
          aqlli tavsiyalari, faoliyat tahlili va motivatsion iqtiboslariga ega.
        </p>
      </div>

      {/* Random Suggestion */}
      {randomSuggestion && (
        <div style={{
          background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
          borderRadius: '1rem',
          padding: '1.25rem',
          marginBottom: '2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }} className="fade-in fade-in-delay-1">
          <div style={{
            background: '#16a34a',
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Sparkles size={24} color="white" />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.85rem', margin: '0 0 0.15rem 0', color: '#166534' }}>
              🎯 AI tasodifiy tavsiyasi — {randomSuggestion.direction?.icon} {randomSuggestion.direction?.name}
            </p>
            <p style={{ fontStyle: 'italic', margin: 0, color: '#15803d' }}>
              "{randomSuggestion.quote}"
            </p>
          </div>
          <button
            className="btn btn-ghost"
            onClick={() => setRandomSuggestion(getRandomActivitySuggestion())}
            style={{ fontSize: '0.85rem', color: '#16a34a', flexShrink: 0 }}
          >
            <Sparkles size={14} /> Yangilash
          </button>
        </div>
      )}

      {/* Direction Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'clamp(1rem, 3vw, 1.5rem)',
      }}>
        {ALL_DIRECTIONS.map((direction, idx) => (
          <div key={direction.id} className={`fade-in ${idx > 0 ? `fade-in-delay-${Math.min(idx, 3)}` : ''}`}>
            <DirectionCard direction={direction} onSelect={setSelectedDirection} />
          </div>
        ))}
      </div>

      {/* Info Footer */}
      <div className="glass-panel fade-in fade-in-delay-4" style={{ marginTop: '2.5rem', textAlign: 'center', padding: '1.5rem' }}>
        <BookOpen size={24} style={{ color: 'var(--primary)', marginBottom: '0.5rem' }} />
        <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1rem' }}>AI Yordamchi Qanday Ishlaydi?</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
          Har bir yo'nalish o'zining sun'iy intellekt moduliga ega. AI sizga faoliyat tavsiyalarini beradi, 
          matnlarni tahlil qiladi va motivatsion iqtiboslar bilan ruhlantirib turadi. 
          Yo'nalishni tanlang va AI yordamchidan foydalaning!
        </p>
      </div>
    </div>
  );
}