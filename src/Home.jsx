import { Link } from 'react-router-dom';
import { Leaf, Trophy, Video, TreePine, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
      {/* Hero Section */}
      <section style={{ textAlign: 'center', marginBottom: '3rem' }} className="fade-in">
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
          fontSize: 'clamp(2rem, 5vw, 3rem)', 
          color: 'var(--primary-dark)', 
          marginBottom: '1rem',
          lineHeight: 1.2
        }}>
          Yashil Makon — Tabiatni Asrang!
        </h1>
        <p style={{ 
          fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', 
          maxWidth: '700px', 
          margin: '0 auto 2rem auto',
          padding: '0 1rem'
        }}>
          Mahallangizni yashil hududga aylantiring. Daraxt eking, hududni tozalang, 
          jarayonni videoga oling va AI orqali tangalar yig'ing. Har 2 haftada eng 
          faol ishtirokchilar qimmatbaho sovg'alar bilan taqdirlanadi!
        </p>
        <Link to="/register" className="btn btn-primary" style={{ 
          fontSize: 'clamp(1rem, 2vw, 1.125rem)', 
          padding: '0.875rem 2.5rem',
          gap: '0.5rem'
        }}>
          Hozir qo'shiling <ArrowRight size={20} />
        </Link>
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
