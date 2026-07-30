import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  TreePine,
  User,
  Shield,
  Globe,
  GraduationCap,
  Leaf,
  BookMarked,
  Sparkles,
} from 'lucide-react';
import { loginUser } from './api';
import { ALL_DIRECTIONS } from './ai/index';

export default function Login() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!phone.trim()) {
      setError("Iltimos, telefon raqamni kiriting");
      return;
    }
    if (!password.trim()) {
      setError("Iltimos, parolni kiriting");
      return;
    }

    setIsLoading(true);

    try {
      await loginUser(phone, password);
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 1200);
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    background: '#f8fafc',
    border: '1.5px solid #e2e8f0',
    borderRadius: '0.75rem',
    padding: '0.7rem 1rem 0.7rem 2.75rem',
    fontSize: '0.875rem',
    color: '#1e293b',
    outline: 'none',
    transition: 'all 0.2s ease',
    fontWeight: 600,
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', minHeight: '80vh', padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', width: '100%', maxWidth: '780px', flexWrap: 'wrap', justifyContent: 'center' }}>

        {/* Chap — Yo'nalishlar / Bo'limlar tezkor tugmalar */}
        <div style={{ flex: '0 0 280px', minWidth: '250px' }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            style={{
              background: 'rgba(255,255,255,0.08)',
              backdropFilter: 'blur(12px)',
              borderRadius: '1.25rem',
              padding: '1.75rem',
              border: '1px solid rgba(255,255,255,0.15)',
              textAlign: 'center',
            }}
          >
            <p style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '1.25rem',
            }}>
              Yo'nalishlar / Bo'limlar
            </p>
            <div className="direction-quick-access direction-quick-access-vertical" style={{ justifyContent: 'center' }}>
              {ALL_DIRECTIONS.map(dir => {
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
                      e.currentTarget.style.borderColor = dir.color;
                      e.currentTarget.style.color = dir.color;
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = '';
                      e.currentTarget.style.borderColor = dir.color;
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
            <Link
              to="/yonalishlar"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: 'rgba(255,255,255,0.6)',
                fontSize: '0.8rem',
                marginTop: '0.75rem',
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'color 0.2s',
                borderBottom: '1px dashed rgba(255,255,255,0.2)',
                paddingBottom: '0.15rem',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'white'}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
            >
              Barcha yo'nalishlarni ko'rish <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>

        {/* O'ng — Tizimga kirish formasi */}
        <div style={{ flex: 1, maxWidth: '420px', minWidth: '320px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              width: '100%',
              background: 'white',
              borderRadius: '1.5rem',
              padding: '1.5rem 1.5rem 2rem',
              boxShadow: '0 20px 60px -12px rgba(0,0,0,0.15), 0 4px 18px -4px rgba(0,0,0,0.05)',
              border: '1px solid rgba(226,232,240,0.8)',
              position: 'relative',
              overflow: 'hidden',
            }}
            id="login-card-container"
          >
            {/* Decorative top colored line */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '6px',
              background: 'linear-gradient(90deg, #6366f1, #7C3AED)',
            }} />

          {/* Card Header */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', margin: '0.25rem 0 1rem' }} id="card-header">
            {/* Logo */}
            <div style={{
              width: '5rem',
              height: '5rem',
              background: '#1e1b4b',
              borderRadius: '1rem',
              padding: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '0.75rem',
              border: '2px solid rgba(251,191,36,0.6)',
              boxShadow: '0 20px 25px -5px rgba(30,27,75,0.2)',
              transform: 'scale(1)',
              transition: 'transform 0.3s',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <TreePine size={48} color="#fbbf24" />
            </div>

            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(1.25rem, 4vw, 1.5rem)',
              letterSpacing: '-0.025em',
              color: '#1e293b',
              margin: 0,
            }}>
              Toshloq yoshlari
            </h1>
            <p style={{
              fontSize: '8px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#94a3b8',
              fontWeight: 700,
              marginTop: '0.25rem',
              maxWidth: '260px',
              lineHeight: 1.4,
            }}>
              Yashil Makon — Ekologik harakat platformasi
            </p>

            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 'clamp(0.875rem, 2.5vw, 1rem)',
              color: '#6366f1',
              marginTop: '1rem',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              background: '#eef2ff',
              padding: '0.375rem 1rem',
              borderRadius: '0.75rem',
            }}>
              Tizimga kirish
            </h2>
          </div>

          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="success-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2.5rem 0', textAlign: 'center' }}
                id="success-message"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  <CheckCircle2 size={56} style={{ color: '#10b981' }} />
                </motion.div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.125rem', color: '#1f2937', marginTop: '1rem', marginBottom: 0 }}>
                  Muvaffaqiyatli kirdingiz!
                </h3>
                <p style={{ color: '#6b7280', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                  Dashboardga yo'naltirilmoqda...
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="login-form"
                onSubmit={handleSubmit}
                id="login-form-element"
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      background: '#fff1f2',
                      border: '1px solid #fecdd3',
                      color: '#be123c',
                      padding: '0.875rem',
                      borderRadius: '0.75rem',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.625rem',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }}
                    id="error-banner"
                  >
                    <AlertCircle size={16} style={{ marginTop: '0.125rem', flexShrink: 0, color: '#e11d48' }} />
                    <span>{error}</span>
                  </motion.div>
                )}

                {/* Phone Input */}
                <div id="phone-field-group">
                  <label
                    htmlFor="phone"
                    style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.375rem' }}
                  >
                    Telefon raqam
                  </label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', inset: 0, right: 'auto', left: '0.875rem', display: 'flex', alignItems: 'center', pointerEvents: 'none', color: '#94a3b8' }}>
                      <Phone size={16} />
                    </div>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => { setPhone(e.target.value); if (error) setError(null); }}
                      placeholder="+998 XX XXX-XX-XX"
                      disabled={isLoading}
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = '#6366f1'; e.target.style.boxShadow = '0 0 0 4px rgba(99,102,241,0.12)'; }}
                      onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div id="password-field-group">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.375rem' }}>
                    <label
                      htmlFor="password"
                      style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                    >
                      Parol
                    </label>
                    <a
                      href="#forgot-password"
                      onClick={(e) => {
                        e.preventDefault();
                        setError("Parolni tiklash uchun administratorga murojaat qiling.");
                      }}
                      style={{ fontSize: '0.6875rem', color: '#6366f1', fontWeight: 700, textDecoration: 'none', cursor: 'pointer' }}
                      onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
                      onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
                    >
                      Parolni unutdingizmi?
                    </a>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', inset: 0, right: 'auto', left: '0.875rem', display: 'flex', alignItems: 'center', pointerEvents: 'none', color: '#94a3b8' }}>
                      <Lock size={16} />
                    </div>
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); if (error) setError(null); }}
                      placeholder="Parolni kiriting"
                      disabled={isLoading}
                      style={{ ...inputStyle, paddingRight: '2.75rem' }}
                      onFocus={e => { e.target.style.borderColor = '#6366f1'; e.target.style.boxShadow = '0 0 0 4px rgba(99,102,241,0.12)'; }}
                      onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={isLoading}
                      tabIndex={-1}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        left: 'auto',
                        right: '0.875rem',
                        display: 'flex',
                        alignItems: 'center',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#94a3b8',
                        padding: 0,
                      }}
                      id="toggle-password-visibility-btn"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  style={{
                    position: 'relative',
                    width: '100%',
                    background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                    color: 'white',
                    fontWeight: 700,
                    padding: '0.75rem 1rem',
                    borderRadius: '0.75rem',
                    border: 'none',
                    boxShadow: '0 4px 15px rgba(99,102,241,0.3)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                  onMouseEnter={e => { if (!isLoading) { e.currentTarget.style.background = 'linear-gradient(135deg, #4f46e5, #4338ca)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(99,102,241,0.4)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}}
                  onMouseLeave={e => { if (!isLoading) { e.currentTarget.style.background = 'linear-gradient(135deg, #6366f1, #4f46e5)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(99,102,241,0.3)'; e.currentTarget.style.transform = 'none'; }}}
                  id="login-submit-btn"
                >
                  {isLoading ? (
                    <>
                      <Loader2 size={16} style={{ animation: 'spin 1.5s linear infinite' }} />
                      <span>Tekshirilmoqda...</span>
                    </>
                  ) : (
                    <>
                      <span>Kirish</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                {/* Divider */}
                <div style={{ display: 'flex', alignItems: 'center', padding: '0.5rem 0' }} id="form-separator">
                  <div style={{ flex: 1, borderTop: '1px solid #f1f5f9' }} />
                  <span style={{ flexShrink: 0, margin: '0 1rem', color: '#94a3b8', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Yangi foydalanuvchi
                  </span>
                  <div style={{ flex: 1, borderTop: '1px solid #f1f5f9' }} />
                </div>

                {/* Register Link */}
                <Link
                  to="/register"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    width: '100%',
                    background: 'white',
                    border: '2px solid #e0e7ff',
                    color: '#6366f1',
                    fontWeight: 700,
                    padding: '0.75rem 1rem',
                    borderRadius: '0.75rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textDecoration: 'none',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#a5b4fc'; e.currentTarget.style.background = '#eef2ff'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#e0e7ff'; e.currentTarget.style.background = 'white'; }}
                >
                  <User size={16} />
                  <span>Ro'yxatdan o'tish</span>
                  <ArrowRight size={16} />
                </Link>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
        </div>{/* .form-right */}
      </div>{/* .flex-row */}
    </div>
  );
}
