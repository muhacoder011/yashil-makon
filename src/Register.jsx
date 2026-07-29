import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, UserPlus, Phone, MessageCircle, CheckCircle } from 'lucide-react';
import { registerUser, sendOtp, verifyOtp } from './api';

export default function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1=phone, 2=otp, 3=details
  const [phone, setPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [timer, setTimer] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    mahalla: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [devCode, setDevCode] = useState(''); // OTP code shown in dev mode
  const [isDevMode, setIsDevMode] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  // === Step 1: Send OTP ===
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!phone) {
      setError('Telefon raqamni kiriting!');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const result = await sendOtp(phone);
      setOtpSent(true);
      setStep(2);
      // In dev mode, show the OTP code on screen
      if (result.devMode && result.code) {
        setDevCode(result.code);
        setIsDevMode(true);
      }
      // Start countdown timer (expiresIn seconds from backend)
      if (result.expiresIn) {
        setTimer(result.expiresIn);
        const interval = setInterval(() => {
          setTimer((prev) => {
            if (prev <= 1) {
              clearInterval(interval);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // === Resend OTP ===
  const handleResendOtp = async () => {
    setLoading(true);
    setError('');
    setOtpCode('');
    try {
      const result = await sendOtp(phone);
      if (result.devMode && result.code) {
        setDevCode(result.code);
        setIsDevMode(true);
      }
      if (result.expiresIn) {
        setTimer(result.expiresIn);
        const interval = setInterval(() => {
          setTimer((prev) => {
            if (prev <= 1) {
              clearInterval(interval);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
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
    setError('');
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
    setError('');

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
      navigate('/dashboard');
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

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', margin: '1rem' }}>
        {/* Steps indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {[1, 2, 3].map((s) => (
            <div key={s} style={{
              width: '32px', height: '32px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.85rem', fontWeight: 600,
              background: step >= s ? 'var(--primary)' : 'var(--bg-secondary)',
              color: step >= s ? 'white' : 'var(--text-secondary)',
              transition: 'all 0.3s',
            }}>
              {step > s ? <CheckCircle size={16} /> : s}
            </div>
          ))}
        </div>

        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>
          {step === 1 && "Ro'yxatdan O'tish"}
          {step === 2 && "SMS kodni kiriting"}
          {step === 3 && "Ma'lumotlarni to'ldiring"}
        </h2>
        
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

        {/* Step 1: Phone Number */}
        {step === 1 && (
          <form onSubmit={handleSendOtp}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>
                <Phone size={14} style={{ marginRight: '0.3rem', verticalAlign: 'middle' }} />
                Telefon raqam
              </label>
              <input 
                type="tel" 
                className="input-field" 
                placeholder="+998 XX XXX-XX-XX" 
                required
                value={phone}
                onChange={(e) => { setPhone(e.target.value); if (error) setError(''); }}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', gap: '0.5rem' }} disabled={loading}>
              {loading ? "Yuborilmoqda..." : <><MessageCircle size={18} /> SMS kod yuborish</>}
            </button>
          </form>
        )}

        {/* Step 2: OTP Code */}
        {step === 2 && (
          <form onSubmit={handleVerifyOtp}>
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              <Phone size={14} style={{ verticalAlign: 'middle' }} /> {phone} raqamiga kod yuborildi
            </p>
            
            {isDevMode && devCode && (
              <div style={{
                background: '#f0fdf4',
                border: '1px solid #86efac',
                borderRadius: '0.75rem',
                padding: '1rem',
                marginBottom: '1rem',
                textAlign: 'center',
              }}>
                <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: '#166534', fontWeight: 500 }}>
                  🧪 TEST REJIMI — SMS yuborilmadi
                </p>
                <p style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: '#16a34a', letterSpacing: '0.5rem' }}>
                  {devCode}
                </p>
                <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.8rem', color: '#166534' }}>
                  Yuqoridagi kodni kiriting
                </p>
              </div>
            )}

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem', textAlign: 'center' }}>
                6 xonali kodni kiriting
              </label>
              <input 
                type="text"
                inputMode="numeric"
                maxLength={6}
                className="input-field" 
                placeholder="000000" 
                required
                value={otpCode}
                onChange={(e) => { setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6)); if (error) setError(''); }}
                style={{ textAlign: 'center', fontSize: '1.5rem', letterSpacing: '0.5rem' }}
              />
            </div>
            {timer > 0 && (
              <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                Kod amal qilish vaqti: {formatTimer(timer)}
              </p>
            )}
            {timer === 0 && (
              <p style={{ textAlign: 'center', color: '#dc2626', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                Kod muddati tugadi. Yangi kod so'rang.
              </p>
            )}
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', gap: '0.5rem' }} disabled={loading || otpVerified}>
              {loading ? "Tekshirilmoqda..." : <><CheckCircle size={18} /> Kodni tasdiqlash</>}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary" 
              style={{ width: '100%', marginTop: '0.5rem', gap: '0.5rem' }}
              onClick={handleResendOtp}
              disabled={loading}
            >
              <MessageCircle size={16} /> Kodni qayta yuborish
            </button>
            <button 
              type="button" 
              className="btn btn-secondary" 
              style={{ width: '100%', marginTop: '0.5rem', gap: '0.5rem' }}
              onClick={() => { setStep(1); setOtpSent(false); setError(''); setDevCode(''); setIsDevMode(false); }}
              disabled={loading}
            >
              Raqamni o'zgartirish
            </button>
          </form>
        )}

        {/* Step 3: Personal Details */}
        {step === 3 && (
          <form onSubmit={handleSubmit}>
            <p style={{ textAlign: 'center', color: 'var(--success)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              <CheckCircle size={16} style={{ verticalAlign: 'middle' }} /> Telefon raqam tasdiqlandi
            </p>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Ism Familiya (ixtiyoriy)</label>
              <input 
                type="text" 
                name="name" 
                className="input-field" 
                placeholder="Masalan: Ali Valiyev" 
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Mahalla nomi</label>
              <input 
                type="text" 
                name="mahalla" 
                className="input-field" 
                placeholder="Masalan: O'zbekiston mahallasi" 
                required 
                value={formData.mahalla}
                onChange={handleChange}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>Parol</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type={showPassword ? 'text' : 'password'}
                  name="password" 
                  className="input-field" 
                  placeholder="Kamida 4 belgi" 
                  required 
                  value={formData.password}
                  onChange={handleChange}
                  style={{ paddingRight: '2.5rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '0.75rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    padding: '0.25rem'
                  }}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem', gap: '0.5rem' }} disabled={loading}>
              {loading ? "Kutilmoqda..." : <><UserPlus size={18} /> Ro'yxatdan o'tish</>}
            </button>
          </form>
        )}

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem' }}>
          Hisobingiz bormi?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600' }}>Tizimga kirish</Link>
        </p>
      </div>
    </div>
  );
}
