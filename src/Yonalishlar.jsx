import { useState, useEffect } from 'react';
import { Sparkles, Lightbulb, Quote, ArrowRight, BookOpen, Globe, GraduationCap, Leaf, Shield, BookMarked, X, CheckCircle, Target, List, Info, ClipboardList, BookTemplate, LightbulbIcon, Rocket, Star } from 'lucide-react';
import { ALL_DIRECTIONS, DIRECTION_MODULES, DIRECTION_GUIDES, DIRECTION_DESIGNS, getDirectionDesign, analyzeTextAcrossDirections, getRandomActivitySuggestion, getSuggestionGuide } from './ai/index';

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

// Har bir yo'nalish uchun kerakli jihozlar va materiallar
function getDirectionMaterials(directionId) {
  const materials = {
    jasorat: [
      { icon: '🇺🇿', name: 'Davlat bayrog\'i' },
      { icon: '🏅', name: 'Ko\'krak nishonlari' },
      { icon: '🎤', name: 'Mikrofon va ovoz tizimi' },
      { icon: '📸', name: 'Foto/video kamera' },
      { icon: '⚽', name: 'Sport anjomlari' },
      { icon: '🎭', name: 'Milliy liboslar' },
    ],
    ibrat: [
      { icon: '📱', name: 'Smartfon (Ibrat academy)' },
      { icon: '📚', name: 'Til darsliklari' },
      { icon: '🎧', name: 'Eshitish vositasi' },
      { icon: '📝', name: 'Bloknot va ruchka' },
      { icon: '🎙️', name: 'Podkast mikrofoni' },
      { icon: '💻', name: 'Noutbuk yoki planshet' },
    ],
    ustoz: [
      { icon: '💻', name: 'Kompyuter / noutbuk' },
      { icon: '📚', name: 'O\'quv adabiyotlari' },
      { icon: '🔧', name: 'Amaliy jihozlar' },
      { icon: '📐', name: 'Matematik asboblar' },
      { icon: '🧪', name: 'Laboratoriya jihozlari' },
      { icon: '📹', name: 'Video darsliklar' },
    ],
    'yashil-makon': [
      { icon: '🌱', name: 'Ko\'chat va urug\'lar' },
      { icon: '🔧', name: 'Belkurak va bog\' asboblari' },
      { icon: '🧤', name: 'Qo\'lqop va himoya vositalari' },
      { icon: '🧹', name: 'Tozalash jihozlari' },
      { icon: '💧', name: 'Suv idishi / shlang' },
      { icon: '📸', name: 'Video kamera' },
    ],
    mutolaa: [
      { icon: '📖', name: 'Badiiy kitoblar' },
      { icon: '📝', name: 'Bloknot va qalam' },
      { icon: '🏷️', name: 'Kitob xatcho\'plari' },
      { icon: '💡', name: 'O\'qish chirog\'i' },
      { icon: '📚', name: 'Kitob javoni' },
      { icon: '🎙️', name: 'Audio kitob qurilmasi' },
    ],
  };
  return materials[directionId] || materials['yashil-makon'];
}

// Har bir yo'nalish uchun muvaffaqiyat sirlari
function getDirectionSuccessTips(directionId) {
  const tips = {
    jasorat: [
      'Tadbirlarni muntazam o\'tkazing — haftada kamida 1 marta',
      'Mahalla yoshlarini faol jalb qiling',
      'Vatanparvarlik mavzusini har bir tadbirda aks ettiring',
      'Sog\'lom turmush tarzini shaxsiy namuna orqali ko\'rsating',
      'Foto va video orqali faoliyatingizni hujjatlashtiring',
      'Milliy bayramlarda maxsus tadbirlar tashkil qiling',
    ],
    ibrat: [
      'Har kuni kamida 10 ta yangi so\'z o\'rganing',
      'Ibrat academy ilovasidan kundalik foydalaning',
      'Til o\'rganish jarayoningizni videoga oling',
      'Do\'stlaringiz bilan til o\'rganish guruhi tuzing',
      'Xorijiy tillardagi filmlarni subtitr bilan tomosha qiling',
      'O\'rganilgan til haqida podkast tayyorlang',
    ],
    ustoz: [
      'Zamonaviy kasblarni o\'rganishga vaqt ajrating',
      'Onlayn kurslardan muntazam foydalaning',
      'Amaliy loyihalar orqali bilimingizni mustahkamlang',
      'Fan olimpiadalarida qatnashishni maqsad qiling',
      'O\'rganganlaringizni boshqalar bilan ulashing',
      '"Ustoz Al" burchagida eng yaxshi ishlarni namoyish eting',
    ],
    'yashil-makon': [
      'Har hafta kamida bitta ekologik faoliyat bajaring',
      'Daraxt ekishni mavsumga qarab rejalashtiring',
      'Mahalla ahlini ekologik tadbirlarga jalb qiling',
      'Chiqindilarni qayta ishlashni odat qiling',
      'Suv va energiyani tejash bo\'yicha maslahatlarni tarqating',
      'Ekologik faoliyatingizni ijtimoiy tarmoqlarda ulashing',
    ],
    mutolaa: [
      'Har kuni 15-20 sahifa kitob o\'qishni odat qiling',
      'O\'qigan kitoblaringiz haqida qisqa izoh yozib boring',
      'Kitob o\'qish marafonida ishtirok eting',
      'Do\'stlaringiz bilan kitob klubi tuzing',
      'O\'qigan kitobingiz yuzasidan video tayyorlang',
      'Kutubxona va kitob do\'konlariga muntazam tashrif buyuring',
    ],
  };
  return tips[directionId] || tips['yashil-makon'];
}

function DirectionCard({ direction, onSelect }) {
  const Icon = ICON_MAP[direction.id] || Leaf;
  const tips = getDirectionSuccessTips(direction.id);
  const design = getDirectionDesign(direction.id);

  return (
    <div
      className={`glass-panel direction-card dir-${direction.id}`}
      style={{
        cursor: 'pointer',
        transition: 'all 0.35s ease',
        borderTop: direction.id === 'ibrat' || direction.id === 'mutolaa' ? `4px solid ${direction.color}` : `5px solid ${direction.color}`,
        borderLeft: direction.id === 'jasorat' || direction.id === 'yashil-makon' ? `4px solid ${direction.color}` : 'none',
        borderRight: 'none',
        borderBottom: direction.id === 'ustoz' ? `4px solid ${direction.color}` : 'none',
        borderRadius: direction.id === 'ibrat' ? '1.25rem' : direction.id === 'yashil-makon' ? '1.5rem' : direction.id === 'mutolaa' ? '0.75rem' : undefined,
        overflow: 'hidden',
        padding: '2rem',
      }}
      onClick={() => onSelect(direction)}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.boxShadow = design.shadowStyle;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1rem' }}>
        <div style={{
          background: design.iconBg,
          width: '72px',
          height: '72px',
          borderRadius: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: `0 6px 16px ${direction.color}22`,
          border: `2px solid ${direction.color}22`,
          fontSize: '2rem',
        }}>
          {design.decorativeIcon}
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ margin: 0, fontSize: '1.25rem', color: direction.color, fontFamily: design.fontAccent }}>
            {direction.icon} {direction.name}
          </h3>
          <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            {direction.title}
          </p>
        </div>
      </div>
      <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {direction.description}
      </p>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.5rem',
        marginBottom: '1rem',
      }}>
        {direction.responsibilities.slice(0, 3).map((r, i) => (
          <span key={i} className="direction-badge" style={{
            fontSize: '0.82rem',
            background: design.iconBg,
            color: direction.color,
            padding: '0.35rem 0.85rem',
            borderRadius: '999px',
            border: `1px solid ${direction.color}22`,
          }}>
            {r}
          </span>
        ))}
        {direction.responsibilities.length > 3 && (
          <span className="direction-badge" style={{
            fontSize: '0.82rem',
            background: design.iconBg,
            color: direction.color,
            padding: '0.35rem 0.85rem',
            borderRadius: '999px',
            border: `1px solid ${direction.color}22`,
            opacity: 0.7,
          }}>
            +{direction.responsibilities.length - 3} ta
          </span>
        )}
      </div>
      {/* Quick tip preview */}
      {tips && tips.length > 0 && (
        <div style={{
          background: design.iconBg,
          borderRadius: '0.65rem',
          padding: '0.65rem 0.9rem',
          marginBottom: '0.85rem',
          fontSize: '0.85rem',
          color: direction.color,
          display: 'flex',
          gap: '0.5rem',
          alignItems: 'flex-start',
          border: `1px solid ${direction.color}22`,
        }}>
          <Sparkles size={14} style={{ flexShrink: 0, marginTop: '0.2rem', color: direction.color }} />
          <span style={{ opacity: 0.9 }}>{tips[0]}</span>
        </div>
      )}
      <div style={{ textAlign: 'right' }}>
        <span style={{ color: direction.color, fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem', justifyContent: 'flex-end', fontWeight: 500, fontFamily: design.fontAccent }}>
          AI yordamchini ochish <ArrowRight size={18} />
        </span>
      </div>
    </div>
  );
}

function ActionCard({ icon, title, subtitle, directionColor, onClick }) {
  return (
    <div
      className="glass-panel action-card"
      onClick={onClick}
      style={{
        padding: '1.5rem',
        textAlign: 'center',
        cursor: onClick ? 'pointer' : 'default',
        borderTop: `4px solid ${directionColor}`,
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = `0 12px 32px ${directionColor}22`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      <div style={{ color: directionColor, marginBottom: '0.5rem', display: 'inline-flex' }}>{icon}</div>
      <p style={{ fontWeight: 600, fontSize: '1rem', margin: 0, color: directionColor }}>{title}</p>
      <p style={{ fontSize: '0.85rem', color: directionColor, margin: '0.2rem 0 0 0', opacity: 0.65 }}>{subtitle}</p>
    </div>
  );
}

function DirectionDetail({ direction, onBack }) {
  const module = DIRECTION_MODULES[direction.id];
  const design = getDirectionDesign(direction.id);
  const [activeTab, setActiveTab] = useState('overview');
  const [activityIdeas, setActivityIdeas] = useState(null);
  const [quote, setQuote] = useState('');
  const [scrollToSection, setScrollToSection] = useState(null);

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

  const guideData = DIRECTION_GUIDES?.[direction.id];

  // Tasodifiy faoliyatni tanlash
  const getRandomFromIdeas = () => {
    const items = Array.isArray(activityIdeas) ? activityIdeas : [activityIdeas].filter(Boolean);
    if (items.length === 0) return null;
    const randomItem = items[Math.floor(Math.random() * items.length)];
    const ideas = randomItem?.ideas || [];
    if (ideas.length === 0) return null;
    const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
    return {
      category: randomItem?.category || randomItem?.label || 'Faoliyat',
      icon: randomItem?.icon || '💡',
      idea: typeof randomIdea === 'string' ? randomIdea : (randomIdea?.title || ''),
    };
  };

  const [featuredIdea, setFeaturedIdea] = useState(null);

  useEffect(() => {
    if (activityIdeas) {
      setFeaturedIdea(getRandomFromIdeas());
    }
  }, [activityIdeas]);

  // Scroll to section after tab changes
  useEffect(() => {
    if (scrollToSection && activeTab === 'guide') {
      setTimeout(() => {
        const el = document.getElementById(scrollToSection);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setScrollToSection(null);
      }, 150);
    }
  }, [activeTab, scrollToSection]);

  const getDetailContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div>
            {/* Quote - Kengaytirilgan */}
            <div style={{
              background: `linear-gradient(135deg, ${direction.color}15, ${direction.color}08)`,
              borderRadius: '1.25rem',
              padding: '2rem',
              marginBottom: '2rem',
              textAlign: 'center',
              position: 'relative',
              border: `1px solid ${direction.color}22`,
            }}>
              <Quote size={40} style={{ color: direction.color, opacity: 0.2, position: 'absolute', top: '1rem', left: '1.25rem' }} />
              <p style={{ fontStyle: 'italic', fontSize: '1.35rem', color: direction.color, margin: '0 0 1rem 0', lineHeight: 1.6, fontWeight: 500 }}>
                "{quote}"
              </p>
              <button className="btn btn-ghost" onClick={handleRefreshQuote} style={{ fontSize: '0.95rem', padding: '0.5rem 1.2rem', color: direction.color }}>
                <Sparkles size={16} /> Yangi iqtibos
              </button>
            </div>

            {/* Featured Activity - Highlight Card */}
            {featuredIdea && (
              <div style={{
                background: `linear-gradient(135deg, ${direction.color}12, ${direction.color}05)`,
                borderRadius: '1.25rem',
                padding: '1.5rem',
                marginBottom: '2rem',
                border: `2px solid ${direction.color}33`,
                position: 'relative',
                overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-25px',
                  right: '-25px',
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: direction.color,
                  opacity: 0.06,
                }} />
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem' }}>
                  <div style={{
                    background: direction.color,
                    width: '56px',
                    height: '56px',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '1.8rem',
                    boxShadow: `0 4px 16px ${direction.color}44`,
                  }}>
                    {featuredIdea.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.8rem', fontWeight: 600, color: direction.color, marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      ⭐ Tavsiya etilgan faoliyat
                    </p>
                    <p style={{ fontWeight: 600, fontSize: '1.1rem', margin: '0 0 0.3rem 0', color: direction.color, opacity: 0.92 }}>
                      {featuredIdea.idea}
                    </p>
                    <p style={{ fontSize: '0.9rem', color: direction.color, margin: 0, opacity: 0.7 }}>
                      {featuredIdea.category}
                    </p>
                  </div>
                  <button
                    className="btn btn-ghost"
                    onClick={() => setFeaturedIdea(getRandomFromIdeas())}
                    style={{ fontSize: '0.85rem', padding: '0.4rem 0.8rem', color: direction.color, flexShrink: 0 }}
                    title="Boshqa faoliyat"
                  >
                    <Sparkles size={14} /> Yangi
                  </button>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem',
            }}>
              <ActionCard
                icon={<Rocket size={28} />}
                title="Qo'llanma"
                subtitle="Bosqichma-bosqich"
                directionColor={direction.color}
                onClick={() => setActiveTab('guide')}
              />
              <ActionCard
                icon={<Lightbulb size={28} />}
                title="AI tavsiyalar"
                subtitle="Yangilab turing"
                directionColor={direction.color}
                onClick={() => { setActiveTab('overview'); handleRefreshIdeas(); }}
              />
              <ActionCard
                icon={<ClipboardList size={28} />}
                title="Materiallar"
                subtitle="Kerakli jihozlar"
                directionColor={direction.color}
                onClick={() => { setActiveTab('guide'); setScrollToSection('materials'); }}
              />
            </div>

            {/* AI Activity Ideas - Kengaytirilgan */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{
                  background: direction.color,
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Lightbulb size={20} color="white" />
                </div>
                <h4 style={{ margin: 0, fontSize: '1.1rem', flex: 1 }}>
                  AI Tavsiya qilgan faoliyatlar
                </h4>
                <button className="btn btn-ghost" onClick={handleRefreshIdeas} style={{ fontSize: '0.85rem', padding: '0.4rem 0.9rem', color: direction.color }}>
                  <Sparkles size={14} /> Yangilash
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {(Array.isArray(activityIdeas) ? activityIdeas : [activityIdeas]).filter(Boolean).map((item, idx) => (
                  <div key={idx} style={{
                    background: 'var(--background)',
                    borderRadius: '1rem',
                    padding: '1.35rem',
                    border: '1px solid var(--border)',
                    transition: 'all 0.25s ease',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = direction.color + '44'; e.currentTarget.style.boxShadow = `0 6px 20px ${direction.color}11`; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                      <span style={{ fontSize: '1.6rem' }}>{item.icon || '💡'}</span>
                      <p style={{ fontWeight: 600, margin: 0, fontSize: '1.05rem', color: direction.color }}>
                        {item.category || item.label || 'Faoliyat'}
                      </p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {(item.ideas || []).slice(0, 4).map((idea, i) => (
                        <div key={i} style={{
                          display: 'flex',
                          gap: '0.6rem',
                          alignItems: 'flex-start',
                          fontSize: '0.9rem',
                          color: 'var(--text-secondary)',
                          padding: '0.25rem 0',
                        }}>
                          <CheckCircle size={14} style={{ color: direction.color, flexShrink: 0, marginTop: '0.3rem' }} />
                          <span>{typeof idea === 'string' ? idea : idea?.title || ''}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Responsibilities - Kengaytirilgan */}
            <div style={{
              background: direction.bgGradient,
              borderRadius: '1.25rem',
              padding: '1.5rem',
              border: `1px solid ${direction.color}22`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                <Target size={22} style={{ color: direction.color }} />
                <h4 style={{ margin: 0, fontSize: '1.05rem', color: direction.color }}>
                  Asosiy vazifalar
                </h4>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                {direction.responsibilities.map((r, i) => (
                  <span key={i} style={{
                    fontSize: '0.9rem',
                    background: 'var(--surface)',
                    color: direction.color,
                    padding: '0.5rem 1.1rem',
                    borderRadius: '999px',
                    border: `1px solid ${direction.color}33`,
                    fontWeight: 500,
                  }}>
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );

      case 'guide':
        return (
          <div>
            {/* Step-by-step Guide */}
            {guideData && (
              <>
                {/* General Tips */}
                <div style={{
                  background: direction.bgGradient,
                  borderRadius: '1rem',
                  padding: '1.5rem',
                  marginBottom: '1.5rem',
                }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem', color: direction.color }}>
                    <Rocket size={24} /> Umumiy tavsiyalar
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {guideData.general?.map((tip, i) => (
                      <div key={i} style={{
                        display: 'flex',
                        gap: '0.75rem',
                        alignItems: 'flex-start',
                        fontSize: '0.95rem',
                        color: direction.color,
                        padding: '0.5rem 0',
                        borderBottom: i < guideData.general.length - 1 ? `1px solid ${direction.color}22` : 'none',
                      }}>
                        <Star size={16} style={{ color: direction.color, flexShrink: 0, marginTop: '0.25rem' }} />
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Basic Steps */}
                <div style={{ marginBottom: '2rem' }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', color: direction.color }}>
                    <List size={24} /> Bosqichma-bosqich qo'llanma
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {guideData.steps?.map((step, i) => (
                      <div key={i} style={{
                        display: 'flex',
                        gap: '1rem',
                        alignItems: 'flex-start',
                        padding: '1rem 1.25rem',
                        borderRadius: '0.85rem',
                        background: i % 2 === 0 ? 'var(--background)' : 'transparent',
                        border: i % 2 === 0 ? `1px solid ${direction.color}22` : 'none',
                        transition: 'all 0.25s ease',
                      }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(6px)'; e.currentTarget.style.background = `${direction.color}11`; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.background = i % 2 === 0 ? 'var(--background)' : 'transparent'; }}
                      >
                        <div style={{
                          background: direction.color,
                          color: 'white',
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1rem',
                          fontWeight: 700,
                          flexShrink: 0,
                          marginTop: '0.05rem',
                          boxShadow: `0 3px 10px ${direction.color}44`,
                        }}>
                          {i + 1}
                        </div>
                        <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                          {step.replace(/^\d+-qadam:\s*/i, '')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Materials & Resources */}
                <div id="materials" style={{
                  background: 'var(--background)',
                  borderRadius: '1rem',
                  padding: '1.5rem',
                  marginBottom: '1.25rem',
                  border: `1px solid ${direction.color}22`,
                }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem', color: direction.color }}>
                    <ClipboardList size={22} /> Kerakli jihozlar va materiallar
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                    {getDirectionMaterials(direction.id).map((mat, i) => (
                      <div key={i} style={{
                        display: 'flex',
                        gap: '0.6rem',
                        alignItems: 'center',
                        padding: '0.75rem 1rem',
                        background: 'var(--surface)',
                        borderRadius: '0.65rem',
                        border: `1px solid ${direction.color}22`,
                        fontSize: '0.9rem',
                        transition: 'all 0.25s ease',
                      }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateX(4px)'; e.currentTarget.style.borderColor = direction.color; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = `${direction.color}22`; }}
                      >
                        <span style={{ fontSize: '1.5rem' }}>{mat.icon}</span>
                        <span style={{ color: direction.color, opacity: 0.88 }}>{mat.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Success Tips */}
                <div style={{
                  background: `linear-gradient(135deg, ${direction.color}08, ${direction.color}03)`,
                  borderRadius: '1rem',
                  padding: '1.5rem',
                  borderLeft: `5px solid ${direction.color}`,
                }}>
                  <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem', color: direction.color }}>
                    <LightbulbIcon size={22} /> Muvaffaqiyat sirlari
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {getDirectionSuccessTips(direction.id).map((tip, i) => (
                      <div key={i} style={{
                        display: 'flex',
                        gap: '0.6rem',
                        alignItems: 'flex-start',
                        fontSize: '0.95rem',
                        color: direction.color,
                        opacity: 0.88,
                      }}>
                        <CheckCircle size={16} style={{ color: direction.color, flexShrink: 0, marginTop: '0.25rem' }} />
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {!guideData && (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                <BookTemplate size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p>Qo'llanma ma'lumotlari hozircha mavjud emas.</p>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`container dir-${direction.id}`} style={{ padding: 'clamp(2rem, 5vw, 4rem) 3rem' }}>
      <button
        className="btn btn-ghost"
        onClick={onBack}
        style={{ marginBottom: '1.5rem', gap: '0.5rem', fontSize: '1.05rem', padding: '0.75rem 1.5rem', borderRadius: '0.75rem' }}
      >
        ← Barcha yo'nalishlar
      </button>

      <div className="direction-header" style={{
        background: direction.bgGradient,
        borderRadius: '1.5rem',
        padding: '2.5rem',
        marginBottom: '2.5rem',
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
        <div style={{
          position: 'absolute',
          bottom: '-20px',
          left: '-20px',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: direction.color,
          opacity: 0.04,
        }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{
            fontSize: '4.5rem',
            background: design.iconBg,
            width: '100px',
            height: '100px',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: `0 6px 24px ${direction.color}44`,
            border: `2px solid ${direction.color}33`,
            transition: 'transform 0.3s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05) rotate(3deg)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1) rotate(0deg)'; }}
          >
            {design.decorativeIcon || direction.icon}
          </div>
          <div>
            <h2 style={{ margin: 0, color: direction.color, fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontFamily: design.fontAccent }}>
              {direction.name}
              <span style={{ fontSize: '1rem', opacity: 0.5, fontWeight: 400, marginLeft: '0.75rem' }}>
                {design.description}
              </span>
            </h2>
            <p style={{ margin: '0.35rem 0 0 0', color: direction.color, opacity: 0.8, fontSize: '1.05rem' }}>
              {DIRECTION_TITLES[direction.id]}
            </p>
            <p style={{ margin: '0.6rem 0 0 0', color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '700px', lineHeight: 1.6 }}>
              {direction.description?.substring(0, 150)}...
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
        {[
          { id: 'overview', label: 'AI tavsiyalar', icon: Lightbulb },
          { id: 'guide', label: "Qo'llanma", icon: BookTemplate },
        ].map(tab => (
          <button
            key={tab.id}
            className={`btn btn-dir-${direction.id} ${activeTab === tab.id ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setActiveTab(tab.id)}
            style={{
              gap: '0.6rem',
              fontSize: '1.05rem',
              padding: '0.85rem 2rem',
              borderRadius: '0.85rem',
              ...(activeTab !== tab.id ? { color: direction.color, border: `1px solid ${direction.color}33` } : {}),
            }}
          >
            <tab.icon size={20} /> {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {getDetailContent()}
    </div>
  );
}

// ===== Suggestion Modal — Tasodifiy tavsiya uchun batafsil qo'llanma =====
function SuggestionModal({ guide, onClose, onRefresh }) {
  if (!guide) return null;

  const dirColor = guide.direction?.color || '#16a34a';
  const dirBg = guide.direction?.bgGradient || 'linear-gradient(135deg, #f0fdf4, #dcfce7)';
  const Icon = ICON_MAP[guide.direction?.id] || Leaf;
  const design = guide.direction?.id ? getDirectionDesign(guide.direction.id) : null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-content dir-${guide.direction?.id || ''}`} onClick={e => e.stopPropagation()} style={{ maxWidth: '900px' }}>
        {/* Modal Header */}
        <div className="modal-header direction-header" style={{
          background: dirBg,
          borderRadius: '1.25rem 1.25rem 0 0',
          padding: '2rem',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '1.25rem',
          position: 'relative',
        }}>
          <div className="direction-pattern" />
          <div style={{
            background: design?.iconBg || dirColor,
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            border: `2px solid ${dirColor}33`,
          }}>
            <span style={{ fontSize: '2rem' }}>{design?.decorativeIcon || guide.direction?.icon}</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
              <span style={{ fontSize: '1.8rem' }}>{guide.direction?.icon}</span>
              <h2 style={{ margin: 0, fontSize: '1.5rem', color: dirColor, fontFamily: design?.fontAccent }}>
                {guide.direction?.name}
              </h2>
            </div>
            <p style={{ margin: '0.3rem 0 0 0', fontSize: '1rem', color: dirColor, opacity: 0.8 }}>
              {guide.direction?.title}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(0,0,0,0.1)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: dirColor,
              flexShrink: 0,
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body" style={{ padding: '2rem', maxHeight: '65vh', overflowY: 'auto' }}>
          {/* Quote */}
          <div style={{
            background: 'var(--background)',
            borderRadius: '0.85rem',
            padding: '1.25rem 1.5rem',
            marginBottom: '1.5rem',
            borderLeft: `5px solid ${dirColor}`,
          }}>
            <Quote size={22} style={{ color: dirColor, opacity: 0.5, marginBottom: '0.4rem' }} />
            <p style={{ fontStyle: 'italic', fontSize: '1.1rem', color: 'var(--text-primary)', margin: 0, lineHeight: 1.5 }}>
              "{guide.quote}"
            </p>
          </div>

          {/* Direction Description */}
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.7 }}>
            {guide.direction?.description}
          </p>

          {/* Basic Steps */}
          <div style={{ marginBottom: '2rem' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem', color: dirColor }}>
              <List size={22} /> Asosiy qadamlar
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {guide.basicSteps?.map((step, i) => (
                <div key={i} style={{
                  display: 'flex',
                  gap: '0.85rem',
                  alignItems: 'flex-start',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.65rem',
                  background: i % 2 === 0 ? 'var(--background)' : 'transparent',
                }}>
                  <div style={{
                    background: dirColor,
                    color: 'white',
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    flexShrink: 0,
                    marginTop: '0.1rem',
                  }}>
                    {i + 1}
                  </div>
                  <span style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                    {step.replace(/^\d+-qadam:\s*/, '')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Steps */}
          {guide.activitySteps?.length > 0 && (
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem', color: dirColor }}>
                <Target size={22} /> Tavsiya etilgan faoliyatlar
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {guide.activitySteps.map((item, idx) => (
                  <div key={idx} style={{
                    background: 'var(--background)',
                    borderRadius: '0.85rem',
                    padding: '1.25rem',
                    border: `1px solid ${dirColor}22`,
                  }}>
                    <p style={{ fontWeight: 600, fontSize: '1rem', marginBottom: '0.6rem', color: dirColor }}>
                      {item.icon} {item.category}
                    </p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>
                      💡 {item.idea}
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      {item.steps?.map((step, si) => (
                        <div key={si} style={{
                          display: 'flex',
                          gap: '0.6rem',
                          alignItems: 'center',
                          fontSize: '0.88rem',
                          color: 'var(--text-secondary)',
                        }}>
                          <CheckCircle size={14} style={{ color: dirColor, flexShrink: 0 }} />
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* General Tips */}
          <div style={{ marginBottom: '1rem' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem', color: dirColor }}>
              <Info size={22} /> Foydali maslahatlar
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[...(guide.generalTips || []), ...(guide.tips || [])].map((tip, i) => (
                <div key={i} style={{
                  display: 'flex',
                  gap: '0.6rem',
                  alignItems: 'flex-start',
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  padding: '0.4rem 0',
                }}>
                  <span style={{ color: dirColor }}>•</span>
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer" style={{
          padding: '1.25rem 2rem',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          gap: '1rem',
          justifyContent: 'flex-end',
          flexWrap: 'wrap',
        }}>
          <button className="btn btn-ghost" onClick={onClose} style={{ gap: '0.4rem', fontSize: '0.95rem', padding: '0.6rem 1.25rem' }}>
            Yopish
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              onRefresh();
            }}
            style={{ gap: '0.4rem', fontSize: '0.95rem', padding: '0.6rem 1.25rem' }}
          >
            <Sparkles size={18} /> Yangi tavsiya
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Yonalishlar() {
  const [selectedDirection, setSelectedDirection] = useState(null);
  const [randomSuggestion, setRandomSuggestion] = useState(null);
  const [showSuggestionGuide, setShowSuggestionGuide] = useState(false);
  const [suggestionGuide, setSuggestionGuide] = useState(null);

  useEffect(() => {
    const suggestion = getRandomActivitySuggestion();
    setRandomSuggestion(suggestion);
  }, []);

  const handleRefreshSuggestion = () => {
    const newSuggestion = getRandomActivitySuggestion();
    setRandomSuggestion(newSuggestion);
    // If modal is open, update guide too
    if (showSuggestionGuide) {
      setSuggestionGuide(getSuggestionGuide(newSuggestion));
    }
  };

  const handleSuggestionClick = () => {
    if (randomSuggestion) {
      const guide = getSuggestionGuide(randomSuggestion);
      setSuggestionGuide(guide);
      setShowSuggestionGuide(true);
    }
  };

  if (selectedDirection) {
    return <DirectionDetail direction={selectedDirection} onBack={() => setSelectedDirection(null)} />;
  }

  return (
    <div className="container" style={{ padding: 'clamp(1.5rem, 4vw, 3rem) 3rem' }}>
      {/* Header */}
      <div className="fade-in" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
          width: '88px',
          height: '88px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.25rem',
          boxShadow: '0 12px 32px rgba(99, 102, 241, 0.35)'
        }}>
          <Sparkles size={44} color="white" />
        </div>
        <h1 style={{ margin: '0 0 0.75rem 0', fontSize: 'clamp(2rem, 4vw, 2.8rem)' }}>Yo'nalishlar va AI</h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.6 }}>
          Loyihaning 5 ta asosiy yo'nalishi bo'yicha AI yordamchilar. Har bir yo'nalish o'zining 
          aqlli tavsiyalari, faoliyat tahlili va motivatsion iqtiboslariga ega.
        </p>
      </div>

      {/* Random Suggestion */}
      {randomSuggestion && (
        <div
          onClick={handleSuggestionClick}
          style={{
            background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)',
            borderRadius: '1.25rem',
            padding: '1.5rem 2rem',
            marginBottom: '2.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '1.25rem',
            flexWrap: 'wrap',
            cursor: 'pointer',
            border: '2px solid transparent',
            transition: 'all 0.3s ease',
          }}
          className="fade-in fade-in-delay-1"
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = '#16a34a';
            e.currentTarget.style.boxShadow = '0 12px 32px rgba(22, 163, 74, 0.15)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'transparent';
            e.currentTarget.style.boxShadow = 'none';
          }}
          role="button"
          tabIndex={0}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handleSuggestionClick(); }}
        >
          <div style={{
            background: '#16a34a',
            width: '60px',
            height: '60px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Sparkles size={32} color="white" />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: '0.95rem', margin: '0 0 0.25rem 0', color: '#166534', fontWeight: 500 }}>
              🎯 AI tasodifiy tavsiyasi — {randomSuggestion.direction?.icon} {randomSuggestion.direction?.name}
            </p>
            <p style={{ fontStyle: 'italic', margin: 0, color: '#15803d', fontSize: '1.05rem' }}>
              "{randomSuggestion.quote}"
            </p>
            <p style={{ fontSize: '0.85rem', margin: '0.4rem 0 0 0', color: '#16a34a', opacity: 0.7 }}>
              👆 Batafsil qo'llanmani ko'rish uchun bosing
            </p>
          </div>
          <button
            className="btn btn-ghost"
            onClick={e => { e.stopPropagation(); handleRefreshSuggestion(); }}
            style={{ fontSize: '0.9rem', padding: '0.5rem 1rem', color: '#16a34a', flexShrink: 0 }}
          >
            <Sparkles size={16} /> Yangilash
          </button>
        </div>
      )}

      {/* Direction Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
        gap: 'clamp(1rem, 3vw, 1.5rem)',
      }}>
        {ALL_DIRECTIONS.map((direction, idx) => (
          <div key={direction.id} className={`fade-in ${idx > 0 ? `fade-in-delay-${Math.min(idx, 3)}` : ''}`}>
            <DirectionCard direction={direction} onSelect={setSelectedDirection} />
          </div>
        ))}
      </div>

      {/* Info Footer */}
      <div className="glass-panel fade-in fade-in-delay-4" style={{ marginTop: '3rem', textAlign: 'center', padding: '2rem', borderRadius: '1.25rem' }}>
        <BookOpen size={32} style={{ color: 'var(--primary)', marginBottom: '0.75rem' }} />
        <h3 style={{ margin: '0 0 0.75rem 0', fontSize: '1.15rem' }}>AI Yordamchi Qanday Ishlaydi?</h3>
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto', lineHeight: 1.6 }}>
          Har bir yo'nalish o'zining sun'iy intellekt moduliga ega. AI sizga faoliyat tavsiyalarini beradi, 
          matnlarni tahlil qiladi va motivatsion iqtiboslar bilan ruhlantirib turadi. 
          Yo'nalishni tanlang va AI yordamchidan foydalaning!
        </p>
      </div>

      {/* Suggestion Modal */}
      {showSuggestionGuide && suggestionGuide && (
        <SuggestionModal
          guide={suggestionGuide}
          onClose={() => setShowSuggestionGuide(false)}
          onRefresh={handleRefreshSuggestion}
        />
      )}
    </div>
  );
}