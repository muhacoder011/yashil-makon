import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, LogIn, Phone, User } from 'lucide-react';
import { loginUser } from './api';

export default function Login() {
  const navigate = useNavigate();
  const [loginMethod, setLoginMethod] = useState('name'); // 'name' | 'phone'
  const [formData, setFormData] = useState({
    login: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.login || !formData.password) {
      setError("Iltimos, barcha maydonlarni to'ldiring!");
      setLoading(false);
      return;
    }

    try {
      const isPhone = loginMethod === 'phone';
      await loginUser(formData.login, formData.password, isPhone);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', margin: '1rem' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>Tizimga Kirish</h2>
        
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
        
        <form onSubmit={handleSubmit}>
          {/* Login method toggle */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            <button
              type="button"
              onClick={() => { setLoginMethod('name'); setFormData({ ...formData, login: '' }); }}
              className={`btn ${loginMethod === 'name' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ flex: 1, fontSize: '0.85rem', padding: '0.6rem' }}
            >
              <User size={16} /> Ism bilan
            </button>
            <button
              type="button"
              onClick={() => { setLoginMethod('phone'); setFormData({ ...formData, login: '' }); }}
              className={`btn ${loginMethod === 'phone' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ flex: 1, fontSize: '0.85rem', padding: '0.6rem' }}
            >
              <Phone size={16} /> Telefon bilan
            </button>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>
              {loginMethod === 'name' ? 'Ism Familiya' : 'Telefon raqam'}
            </label>
            <input 
              type={loginMethod === 'phone' ? 'tel' : 'text'}
              name="login" 
              className="input-field" 
              placeholder={loginMethod === 'name' ? 'Masalan: Ali Valiyev' : '+998 XX XXX-XX-XX'}
              required 
              value={formData.login}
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
                placeholder="Parolni kiriting" 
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
            {loading ? "Kutilmoqda..." : <><LogIn size={18} /> Kirish</>}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem' }}>
          Hisobingiz yo'qmi?{' '}
          <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '600' }}>Ro'yxatdan o'tish</Link>
        </p>
      </div>
    </div>
  );
}
