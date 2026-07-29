import { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { TreePine, LogOut, User, Menu, X, Leaf, Sparkles } from 'lucide-react';
import { getToken, getStoredUser, clearToken, fetchCurrentUser, isAuthenticated } from './api';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Try to fetch current user from backend using token
    if (getToken()) {
      const stored = getStoredUser();
      if (stored) setUser(stored);
      // Silently refresh user data from backend
      fetchCurrentUser().then(u => {
        if (u) setUser(u);
      }).catch(() => {
        // If token expired, user will be null
        if (!getToken()) setUser(null);
      });
    } else {
      setUser(null);
    }
  }, [location]);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    clearToken();
    setUser(null);
    setMenuOpen(false);
    navigate('/');
  };

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
  const isHomePage = location.pathname === '/';

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
      background: isAuthPage
        ? 'linear-gradient(135deg, #4A1D96, #7C3AED, #0891B2)'
        : undefined,
    }}>
      {/* Animated background orbs - only show on non-auth pages */}
      {!isAuthPage && (
        <>
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </>
      )}
      
      {/* Auth page ambient glow */}
      {isAuthPage && (
        <>
          <div style={{
            position: 'absolute',
            top: '-10%',
            left: '-10%',
            width: '50%',
            height: '50%',
            borderRadius: '50%',
            background: 'rgba(192, 132, 252, 0.2)',
            filter: 'blur(120px)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-10%',
            right: '-10%',
            width: '50%',
            height: '50%',
            borderRadius: '50%',
            background: 'rgba(34, 211, 238, 0.15)',
            filter: 'blur(120px)',
            pointerEvents: 'none',
          }} />
        </>
      )}

      <header className="nav-header" style={{
        background: isAuthPage ? 'transparent' : undefined,
        borderBottom: isAuthPage ? 'none' : undefined,
      }}>
        <div className="container nav-container" style={{
          justifyContent: isAuthPage ? 'center' : undefined,
          padding: isAuthPage ? '0.5rem 3rem' : undefined,
        }}>
          <Link to="/" className="brand" onClick={() => setMenuOpen(false)} style={{
            color: isAuthPage ? 'white' : undefined,
            WebkitTextFillColor: isAuthPage ? 'white' : undefined,
          }}>
            <TreePine size={28} />
            Toshloq bollar
          </Link>

          {!isAuthPage && (
            <>
              <button 
                className="mobile-menu-btn" 
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? 'Yopish' : 'Menyu'}
              >
                {menuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>

              <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
                <Link to="/yonalishlar" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Sparkles size={16} /> Yo'nalishlar
                </Link>
                {user ? (
                  <>
                    <Link to="/dashboard" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <User size={16} /> {user.name}
                    </Link>
                    <Link to="/profile" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <User size={16} /> Profil
                    </Link>
                    <Link to="/rating" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Leaf size={16} /> Reyting
                    </Link>
                    <Link to="/admin" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', opacity: 0.7 }}>
                      Admin
                    </Link>
                    <button onClick={handleLogout} className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}>
                      <LogOut size={16} /> Chiqish
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/rating" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Leaf size={16} /> Reyting
                    </Link>
                    <Link to="/dashboard" className="nav-link">Dashboard</Link>
                    <Link to="/login" className="nav-link">Kirish</Link>
                    <Link to="/register" className="btn btn-primary">Ro'yxatdan o'tish</Link>
                  </>
                )}
              </nav>
            </>
          )}
        </div>
      </header>
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      {!isAuthPage && (
        <footer className="site-footer">
          <div className="container">
            <p>&copy; {new Date().getFullYear()} Toshloq bollar — Bizga qo'shiling! Barcha huquqlar himoyalangan.</p>
          </div>
        </footer>
      )}
    </div>
  );
}
