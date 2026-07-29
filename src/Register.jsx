import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Eye, EyeOff, UserPlus, Phone, MessageCircle, CheckCircle,
  ArrowRight, AlertCircle, Loader2, TreePine, Lock, User, MapPin,
  CheckCircle2,
} from 'lucide-react';
import { registerUser, sendOtp, verifyOtp } from './api';

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1=phone, 2=otp, 3=details
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [timer, setTimer] = useState(0);
  const timerRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    mahalla: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [devCode, setDevCode] = useState('');
  const [isDevMode, setIsDevMode] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const startTimer = (seconds) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTimer(seconds);
    timerRef.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // === Step 1: Send OTP ===
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!phone.trim()) {
      setError('Telefon raqamni kiriting!');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await sendOtp(phone);
      setOtpSent(true);
      setStep(2);
      if (result.devMode && result.code) {
        setDevCode(result.code);
        setIsDevMode(true);
      }
      if (result.expiresIn) {
        startTimer(result.expiresIn);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // === Resend OTP ===
  const handleResendOtp = async () => {
    if (loading) return;
    setLoading(true);
    setError(null);
    setOtpCode('');
    try {
      const result = await sendOtp(phone);
      if (result.devMode && result.code) {
        setDevCode(result.code);
        setIsDevMode(true);
      }
      if (result.expiresIn) {
        startTimer(result.expiresIn);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // === Step 2: Verify OTP ===
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otpCode) {
      setError('Tasdiqlash kodini kiriting!');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await verifyOtp(phone, otpCode);
      setOtpVerified(true);
      setStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // === Step 3: Complete Registration ===
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!formData.mahalla || !formData.password) {
      setError("Mahalla va parol majburiy!");
      setLoading(false);
      return;
    }

    if (formData.password.length < 4) {
      setError("Parol kamida 4 belgidan iborat bo'lishi kerak!");
      setLoading(false);
      return;
    }

    try {
      await registerUser(phone, formData.mahalla, formData.password, formData.name);
      setSuccess(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatTimer = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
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
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', padding: '0 1rem' }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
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
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', margin: '0.25rem 0 1rem' }}>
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
            }}>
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
              Toshloq bollar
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

            {/* Steps indicator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem' }}>
              {[1, 2, 3].map((s) => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{
                    width: '2rem',
                    height: '2rem',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    background: step >= s ? '#6366f1' : '#f1f5f9',
                    color: step >= s ? 'white' : '#94a3b8',
                    transition: 'all 0.3s',
                  }}>
                    {step > s ? <CheckCircle size={14} /> : s}
                  </div>
                  {s < 3 && (
                    <div style={{
                      width: '1.5rem',
                      height: '2px',
                      background: step > s ? '#6366f1' : '#e2e8f0',
                      transition: 'all 0.3s',
                    }} />
                  )}
                </div>
              ))}
            </div>

            <h2 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 'clamp(0.875rem, 2.5vw, 1rem)',
              color: '#6366f1',
              marginTop: '0.75rem',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              background: '#eef2ff',
              padding: '0.375rem 1rem',
              borderRadius: '0.75rem',
            }}>
              {step === 1 && "Ro'yxatdan o'tish"}
              {step === 2 && "SMS kodni kiriting"}
              {step === 3 && "Ma'lumotlarni to'ldiring"}
            </h2>
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Phone Number */}
            {step === 1 && !success && (
              <motion.form
                key="step-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSendOtp}
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ background: '#fff1f2', border: '1px solid #fecdd3', color: '#be123c', padding: '0.875rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'flex-start', gap: '0.625rem', fontSize: '0.75rem', fontWeight: 600 }}
                  >
                    <AlertCircle size={16} style={{ marginTop: '0.125rem', flexShrink: 0, color: '#e11d48' }} />
                    <span>{error}</span>
                  </motion.div>
                )}

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.375rem' }}>
                    <Phone size={14} style={{ marginRight: '0.3rem', verticalAlign: 'middle' }} />
                    Telefon raqam
                  </label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', inset: 0, right: 'auto', left: '0.875rem', display: 'flex', alignItems: 'center', pointerEvents: 'none', color: '#94a3b8' }}>
                      <Phone size={16} />
                    </div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => { setPhone(e.target.value); if (error) setError(null); }}
                      placeholder="+998 XX XXX-XX-XX"
                      disabled={loading}
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = '#6366f1'; e.target.style.boxShadow = '0 0 0 4px rgba(99,102,241,0.12)'; }}
                      onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                    color: 'white',
                    fontWeight: 700,
                    padding: '0.75rem 1rem',
                    borderRadius: '0.75rem',
                    border: 'none',
                    boxShadow: '0 4px 15px rgba(99,102,241,0.3)',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                  onMouseEnter={e => { if (!loading) { e.currentTarget.style.background = 'linear-gradient(135deg, #4f46e5, #4338ca)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(99,102,241,0.4)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}}
                  onMouseLeave={e => { if (!loading) { e.currentTarget.style.background = 'linear-gradient(135deg, #6366f1, #4f46e5)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(99,102,241,0.3)'; e.currentTarget.style.transform = 'none'; }}}
                >
                  {loading ? (
                    <><Loader2 size={16} style={{ animation: 'spin 1.5s linear infinite' }} /><span>Yuborilmoqda...</span></>
                  ) : (
                    <><MessageCircle size={16} /><span>SMS kod yuborish</span></>
                  )}
                </button>
              </motion.form>
            )}

            {/* Step 2: OTP Code */}
            {step === 2 && !success && (
              <motion.form
                key="step-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleVerifyOtp}
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ background: '#fff1f2', border: '1px solid #fecdd3', color: '#be123c', padding: '0.875rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'flex-start', gap: '0.625rem', fontSize: '0.75rem', fontWeight: 600 }}
                  >
                    <AlertCircle size={16} style={{ marginTop: '0.125rem', flexShrink: 0, color: '#e11d48' }} />
                    <span>{error}</span>
                  </motion.div>
                )}

                <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.85rem', margin: 0 }}>
                  <Phone size={14} style={{ verticalAlign: 'middle' }} /> {phone} raqamiga kod yuborildi
                </p>

                {isDevMode && devCode && (
                  <div style={{
                    background: '#eef2ff',
                    border: '1px solid #c7d2fe',
                    borderRadius: '0.75rem',
                    padding: '1rem',
                    textAlign: 'center',
                  }}>
                    <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: '#4338ca', fontWeight: 500 }}>
                      🧪 TEST REJIMI — SMS yuborilmadi
                    </p>
                    <p style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: '#6366f1', letterSpacing: '0.5rem' }}>
                      {devCode}
                    </p>
                    <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.8rem', color: '#4338ca' }}>
                      Yuqoridagi kodni kiriting
                    </p>
                  </div>
                )}

                <div>
                  <label style={{ display: 'block', textAlign: 'center', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                    6 xonali kodni kiriting
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => { setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6)); if (error) setError(null); }}
                    placeholder="000000"
                    disabled={loading || otpVerified}
                    style={{
                      ...inputStyle,
                      textAlign: 'center',
                      fontSize: '1.5rem',
                      letterSpacing: '0.5rem',
                      paddingLeft: '1rem',
                      fontFamily: "'JetBrains Mono', monospace",
                      fontWeight: 700,
                    }}
                    onFocus={e => { e.target.style.borderColor = '#6366f1'; e.target.style.boxShadow = '0 0 0 4px rgba(99,102,241,0.12)'; }}
                    onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>

                {timer > 0 && (
                  <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.8rem', margin: 0 }}>
                    Kod amal qilish vaqti: <strong style={{ color: '#6366f1' }}>{formatTimer(timer)}</strong>
                  </p>
                )}
                {timer === 0 && (
                  <p style={{ textAlign: 'center', color: '#dc2626', fontSize: '0.85rem', margin: 0 }}>
                    Kod muddati tugadi. Yangi kod so'rang.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || otpVerified}
                  style={{
                    width: '100%',
                    background: otpVerified ? '#e2e8f0' : 'linear-gradient(135deg, #6366f1, #4f46e5)',
                    color: otpVerified ? '#94a3b8' : 'white',
                    fontWeight: 700,
                    padding: '0.75rem 1rem',
                    borderRadius: '0.75rem',
                    border: 'none',
                    boxShadow: otpVerified ? 'none' : '0 4px 15px rgba(99,102,241,0.3)',
                    cursor: (loading || otpVerified) ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                  onMouseEnter={e => { if (!loading && !otpVerified) { e.currentTarget.style.background = 'linear-gradient(135deg, #4f46e5, #4338ca)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(99,102,241,0.4)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}}
                  onMouseLeave={e => { if (!loading && !otpVerified) { e.currentTarget.style.background = 'linear-gradient(135deg, #6366f1, #4f46e5)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(99,102,241,0.3)'; e.currentTarget.style.transform = 'none'; }}}
                >
                  {loading ? (
                    <><Loader2 size={16} style={{ animation: 'spin 1.5s linear infinite' }} /><span>Tekshirilmoqda...</span></>
                  ) : otpVerified ? (
                    <><CheckCircle size={16} /><span>Tasdiqlandi ✓</span></>
                  ) : (
                    <><CheckCircle size={16} /><span>Kodni tasdiqlash</span></>
                  )}
                </button>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={loading}
                    style={{
                      flex: 1,
                      background: 'white',
                      border: '2px solid #e2e8f0',
                      color: '#64748b',
                      fontWeight: 700,
                      padding: '0.65rem 0.75rem',
                      borderRadius: '0.75rem',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                    onMouseEnter={e => { if (!loading) { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.color = '#6366f1'; }}}
                    onMouseLeave={e => { if (!loading) { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#64748b'; }}}
                  >
                    <MessageCircle size={14} /> Qayta yuborish
                  </button>
                  <button
                    type="button"
                    onClick={() => { setStep(1); setOtpSent(false); setError(null); setDevCode(''); setIsDevMode(false); if (timerRef.current) clearInterval(timerRef.current); }}
                    disabled={loading}
                    style={{
                      flex: 1,
                      background: 'white',
                      border: '2px solid #e2e8f0',
                      color: '#64748b',
                      fontWeight: 700,
                      padding: '0.65rem 0.75rem',
                      borderRadius: '0.75rem',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                    onMouseEnter={e => { if (!loading) { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.color = '#6366f1'; }}}
                    onMouseLeave={e => { if (!loading) { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#64748b'; }}}
                  >
                    <Phone size={14} /> Raqamni o'zgartirish
                  </button>
                </div>
              </motion.form>
            )}

            {/* Step 3: Personal Details */}
            {step === 3 && !success && (
              <motion.form
                key="step-3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
              >
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ background: '#fff1f2', border: '1px solid #fecdd3', color: '#be123c', padding: '0.875rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'flex-start', gap: '0.625rem', fontSize: '0.75rem', fontWeight: 600 }}
                  >
                    <AlertCircle size={16} style={{ marginTop: '0.125rem', flexShrink: 0, color: '#e11d48' }} />
                    <span>{error}</span>
                  </motion.div>
                )}

                <div style={{
                  background: '#eef2ff',
                  border: '1px solid #c7d2fe',
                  borderRadius: '0.75rem',
                  padding: '0.75rem 1rem',
                  textAlign: 'center',
                }}>
                  <p style={{ margin: 0, color: '#4338ca', fontSize: '0.85rem', fontWeight: 600 }}>
                    <CheckCircle size={16} style={{ verticalAlign: 'middle', marginRight: '0.3rem' }} />
                    Telefon raqam tasdiqlandi ✓
                  </p>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.375rem' }}>
                    <User size={14} style={{ marginRight: '0.3rem', verticalAlign: 'middle' }} />
                    Ism Familiya (ixtiyoriy)
                  </label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', inset: 0, right: 'auto', left: '0.875rem', display: 'flex', alignItems: 'center', pointerEvents: 'none', color: '#94a3b8' }}>
                      <User size={16} />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Masalan: Ali Valiyev"
                      disabled={loading}
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = '#6366f1'; e.target.style.boxShadow = '0 0 0 4px rgba(99,102,241,0.12)'; }}
                      onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.375rem' }}>
                    <MapPin size={14} style={{ marginRight: '0.3rem', verticalAlign: 'middle' }} />
                    Mahalla nomi
                  </label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', inset: 0, right: 'auto', left: '0.875rem', display: 'flex', alignItems: 'center', pointerEvents: 'none', color: '#94a3b8' }}>
                      <MapPin size={16} />
                    </div>
                    <input
                      type="text"
                      name="mahalla"
                      value={formData.mahalla}
                      onChange={handleChange}
                      placeholder="Masalan: O'zbekiston mahallasi"
                      required
                      disabled={loading}
                      style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = '#6366f1'; e.target.style.boxShadow = '0 0 0 4px rgba(99,102,241,0.12)'; }}
                      onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.375rem' }}>
                    <Lock size={14} style={{ marginRight: '0.3rem', verticalAlign: 'middle' }} />
                    Parol
                  </label>
                  <div style={{ position: 'relative' }}>
                    <div style={{ position: 'absolute', inset: 0, right: 'auto', left: '0.875rem', display: 'flex', alignItems: 'center', pointerEvents: 'none', color: '#94a3b8' }}>
                      <Lock size={16} />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Kamida 4 belgi"
                      required
                      disabled={loading}
                      style={{ ...inputStyle, paddingRight: '2.75rem' }}
                      onFocus={e => { e.target.style.borderColor = '#6366f1'; e.target.style.boxShadow = '0 0 0 4px rgba(99,102,241,0.12)'; }}
                      onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={loading}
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
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
                    color: 'white',
                    fontWeight: 700,
                    padding: '0.75rem 1rem',
                    borderRadius: '0.75rem',
                    border: 'none',
                    boxShadow: '0 4px 15px rgba(99,102,241,0.3)',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                  onMouseEnter={e => { if (!loading) { e.currentTarget.style.background = 'linear-gradient(135deg, #4f46e5, #4338ca)'; e.currentTarget.style.boxShadow = '0 8px 25px rgba(99,102,241,0.4)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}}
                  onMouseLeave={e => { if (!loading) { e.currentTarget.style.background = 'linear-gradient(135deg, #6366f1, #4f46e5)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(99,102,241,0.3)'; e.currentTarget.style.transform = 'none'; }}}
                >
                  {loading ? (
                    <><Loader2 size={16} style={{ animation: 'spin 1.5s linear infinite' }} /><span>Kutilmoqda...</span></>
                  ) : (
                    <><UserPlus size={16} /><span>Ro'yxatdan o'tish</span></>
                  )}
                </button>
              </motion.form>
            )}

            {/* Success State */}
            {success && (
              <motion.div
                key="success-state"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2.5rem 0', textAlign: 'center' }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  <CheckCircle2 size={56} style={{ color: '#10b981' }} />
                </motion.div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: '1.125rem', color: '#1f2937', marginTop: '1rem', marginBottom: 0 }}>
                  Muvaffaqiyatli ro'yxatdan o'tdingiz!
                </h3>
                <p style={{ color: '#6b7280', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                  Dashboardga yo'naltirilmoqda...
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer link - only show when no success */}
          {!success && (
            <div style={{ display: 'flex', alignItems: 'center', padding: '0.75rem 0 0' }} id="form-separator">
              <div style={{ flex: 1, borderTop: '1px solid #f1f5f9' }} />
              <span style={{ flexShrink: 0, margin: '0 1rem', color: '#94a3b8', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Hisobingiz bormi?
              </span>
              <div style={{ flex: 1, borderTop: '1px solid #f1f5f9' }} />
            </div>
          )}

          {!success && (
            <Link
              to="/login"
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
                marginTop: '0.5rem',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#a5b4fc'; e.currentTarget.style.background = '#eef2ff'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e0e7ff'; e.currentTarget.style.background = 'white'; }}
            >
              <ArrowRight size={16} />
              <span>Tizimga kirish</span>
            </Link>
          )}
        </motion.div>
      </div>
    </div>
  );
}
