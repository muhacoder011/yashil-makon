import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, UserPlus, Phone } from 'lucide-react';
import { registerUser } from './api';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phone: '',
    name: '',
    mahalla: '',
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

    if (!formData.phone || !formData.mahalla || !formData.password) {
      setError("Telefon raqam, mahalla va parol majburiy!");
      setLoading(false);
      return;
    }

    if (formData.password.length < 4) {
      setError("Parol kamida 4 belgidan iborat bo'lishi kerak!");
      setLoading(false);
      return;
    }

    try {
      await registerUser(formData.phone, formData.mahalla, formData.password, formData.name);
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
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>Ro'yxatdan O'tish</h2>
        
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
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', fontSize: '0.9rem' }}>
              <Phone size={14} style={{ marginRight: '0.3rem', verticalAlign: 'middle' }} />
              Telefon raqam
            </label>
            <input 
              type="tel" 
              name="phone" 
              className="input-field" 
              placeholder="+998 XX XXX-XX-XX" 
              required
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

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

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem' }}>
          Hisobingiz bormi?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600' }}>Tizimga kirish</Link>
        </p>
      </div>
    </div>
  );
}
