import { Link } from 'react-router-dom';
import { Leaf, Trophy, Video, TreePine, ArrowRight, Shield, Globe, GraduationCap, BookMarked } from 'lucide-react';

export default function Home() {
  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
      {/* Hero + Yo'nalishlar Tezkor Tugmalar — Toshloq IM uslubi */}
      <div className="hero-split-layout fade-in" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2rem',
        marginBottom: '3rem',
        alignItems: 'start',
      }}>
        {/* Chap — Tezkor tugmalar (yo'nalishlar) */}
        <section className="fade-in fade-in-delay-1">
          <div style={{
            background: 'var(--surface)',
            borderRadius: '1.25rem',
            padding: '1.75rem',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-md)',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}>
            <p style={{
              textAlign: 'center',
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '1.25rem',
            }}>
            Yo'nalishlar / Bo'limlar
            </p>
            <div className="direction-quick-access direction-quick-access-vertical">
              {[
                { id: 'jasorat', name: 'Jasorat', icon: Shield, color: '#dc2626', bg: '#fef2f2' },
                { id: 'ibrat', name: 'Ibrat farzandlari', icon: Globe, color: '#2563eb', bg: '#eff6ff' },
                { id: 'ustoz', name: 'Ustoz Al', icon: GraduationCap, color: '#7c3aed', bg: '#f5f3ff' },
                { id: 'yashil-makon', name: 'Yashil makon', icon: TreePine, color: '#16a34a', bg: '#f0fdf4' },
                { id: 'mutolaa', name: 'Mutolaa', icon: BookMarked, color: '#d97706', bg: '#fffbeb' },
              ].map(dir => (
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
                    e.currentTarget.style.background = `linear-gradient(135deg, ${dir.bg}, ${dir.color}15)`;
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
                  <dir.icon size={18} color={dir.color} />
                  <span style={{ fontWeight: 600 }}>{dir.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* O'ng — Hero Section */}
        <section style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--primary-light), var(--primary))',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)'
            }}>
              <TreePine size={40} color="white" />
            </div>
          </div>
          <h1 style={{ 
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', 
            color: 'var(--primary-dark)', 
            marginBottom: '1rem',
            lineHeight: 1.2
          }}>
            Toshloq yoshlari — Bizga qo'shiling!
          </h1>
          <p style={{ 
            fontSize: 'clamp(0.9rem, 2vw, 1.1rem)', 
            maxWidth: '550px', 
            margin: '0 auto 2rem auto',
            padding: '0 0.5rem'
          }}>
            Mahallangizni yashil hududga aylantiring. Daraxt eking, hududni tozalang, 
            jarayonni videoga oling va AI orqali tangalar yig'ing. Har 2 haftada eng 
            faol ishtirokchilar qimmatbaho sovg'alar bilan taqdirlanadi!
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-primary" style={{ 
              fontSize: 'clamp(0.9rem, 1.5vw, 1rem)', 
              padding: '0.75rem 2rem',
              gap: '0.5rem'
            }}>
              Hozir qo'shiling <ArrowRight size={18} />
            </Link>
            <Link to="/yonalishlar" className="btn btn-secondary" style={{ 
              fontSize: 'clamp(0.9rem, 1.5vw, 1rem)', 
              padding: '0.75rem 2rem',
              gap: '0.5rem'
            }}>
              Yo'nalishlar
            </Link>
          </div>
        </section>
      </div>

      {/* 5 Directions Section */}
      <section style={{ marginTop: '2rem', marginBottom: '3rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }} className="fade-in">
          <h2 style={{ fontSize: 'clamp(1.5rem, 4vw, 2rem)', color: 'var(--primary-dark)', marginBottom: '0.75rem' }}>
            5 Ta Asosiy Yo'nalish
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Har bir yo'nalish o'zining AI yordamchisiga ega. Quyidagi yo'nalishlar bo'yicha faoliyat olib boring va AI dan tavsiyalar oling.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'clamp(0.75rem, 2vw, 1.25rem)',
        }}>
          {[
            { icon: Shield, color: '#dc2626', bg: '#fef2f2', name: 'Jasorat', desc: 'Vatanparvarlik va sog\'lom turmush', link: '/yonalishlar' },
            { icon: Globe, color: '#2563eb', bg: '#eff6ff', name: 'Ibrat farzandlari', desc: 'Xorijiy tillar va Ibrat academy', link: '/yonalishlar' },
            { icon: GraduationCap, color: '#7c3aed', bg: '#f5f3ff', name: 'Ustoz Al', desc: 'Kasb-hunar va fan olimpiadalari', link: '/yonalishlar' },
            { icon: TreePine, color: '#16a34a', bg: '#f0fdf4', name: 'Yashil makon', desc: 'Ekologiya va obodonlashtirish', link: '/yonalishlar' },
            { icon: BookMarked, color: '#d97706', bg: '#fffbeb', name: 'Mutolaa', desc: 'Kitobxonlik va mutolaa marafoni', link: '/yonalishlar' },
          ].map((dir, i) => (
            <Link key={i} to={dir.link} className={`glass-panel fade-in fade-in-delay-${i + 1}`} style={{
              textAlign: 'center',
              padding: '1.75rem 1.25rem',
              borderTop: `4px solid ${dir.color}`,
              textDecoration: 'none',
              color: 'inherit',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                background: `linear-gradient(135deg, ${dir.bg}, ${dir.color}15)`,
                width: '60px',
                height: '60px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.75rem',
                transition: 'all 0.3s ease',
              }}
                className="float"
              >
                <dir.icon size={24} />
              </div>
              <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '0.95rem', color: dir.color }}>{dir.name}</h4>
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{dir.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Steps Section */}
      <section style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: 'clamp(1rem, 3vw, 2rem)', 
        marginTop: '3rem' 
      }}>
        <div className="glass-panel fade-in fade-in-delay-1" style={{ textAlign: 'center', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}
             onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
             onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            marginBottom: '1rem', 
            color: 'var(--primary)',
            background: 'var(--primary-light)',
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            alignItems: 'center',
            margin: '0 auto 1.25rem auto'
          }}>
            <Video size={32} />
          </div>
          <h3>1. Video Yuklang</h3>
          <p style={{ fontSize: '0.95rem' }}>Qilgan ishingizni (daraxt ekish, tozalash) videoga olib platformaga yuklang.</p>
        </div>

        <div className="glass-panel fade-in fade-in-delay-1" style={{ textAlign: 'center', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}
             onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
             onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            marginBottom: '1rem', 
            color: 'var(--primary)',
            background: 'var(--primary-light)',
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            alignItems: 'center',
            margin: '0 auto 1.25rem auto'
          }}>
            <Leaf size={32} />
          </div>
          <h3>2. AI Tahlili</h3>
          <p style={{ fontSize: '0.95rem' }}>Sun'iy intellekt videongizni tahlil qilib, bajargan ishingizga qarab tanga beradi.</p>
        </div>

        <div className="glass-panel fade-in fade-in-delay-2" style={{ textAlign: 'center', transition: 'transform 0.3s ease, box-shadow 0.3s ease' }}
             onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
             onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            marginBottom: '1rem', 
            color: 'var(--primary)',
            background: 'var(--primary-light)',
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            alignItems: 'center',
            margin: '0 auto 1.25rem auto'
          }}>
            <Trophy size={32} />
          </div>
          <h3>3. G'olib Bo'ling</h3>
          <p style={{ fontSize: '0.95rem' }}>Reytingda yuqori o'rinlarni egallang va admin tomonidan maxsus sovg'alarni yutib oling.</p>
        </div>
      </section>
    </div>
  );
}
