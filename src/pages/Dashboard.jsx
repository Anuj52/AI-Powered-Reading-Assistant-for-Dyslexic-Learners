import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Clock, Target, Award, Zap, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      padding: '32px',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>

      {/* Header */}
      <header style={{ marginBottom: '48px' }} className="animate-in">
        <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>
          Welcome back 👋
        </p>
        <h1 style={{
          fontSize: '48px',
          fontWeight: '700',
          background: 'linear-gradient(135deg, #818cf8, #c084fc)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          marginBottom: '8px'
        }}>
          Alex
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '18px' }}>
          Ready to continue your reading adventure?
        </p>
      </header>

      {/* Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '40px'
      }}>
        {[
          { icon: Clock, label: 'Reading Time', value: '45 min', color: '#3b82f6' },
          { icon: Target, label: 'Fluency Score', value: '82%', color: '#10b981' },
          { icon: Zap, label: 'Streak', value: '3 days', color: '#f59e0b' },
          { icon: Award, label: 'Words Learned', value: '156', color: '#8b5cf6' },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="card animate-in"
            style={{
              padding: '24px',
              animationDelay: `${i * 100}ms`
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: `${stat.color}20`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px'
            }}>
              <stat.icon size={24} color={stat.color} />
            </div>
            <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '4px' }}>
              {stat.label}
            </p>
            <p style={{ fontSize: '28px', fontWeight: '700' }}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Main CTA */}
      <div
        className="card animate-in"
        style={{
          padding: '40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          animationDelay: '400ms'
        }}
      >
        <div>
          <div style={{
            display: 'inline-block',
            padding: '6px 12px',
            background: 'rgba(99, 102, 241, 0.2)',
            borderRadius: '20px',
            fontSize: '14px',
            color: '#818cf8',
            marginBottom: '16px'
          }}>
            📚 Daily Goal
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
            Continue Your Journey
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '16px', marginBottom: '20px' }}>
            "The Little Prince" — Chapter 3: A Journey Through the Stars
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              flex: 1,
              maxWidth: '200px',
              height: '8px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '4px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: '35%',
                height: '100%',
                background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
                borderRadius: '4px'
              }} />
            </div>
            <span style={{ color: '#94a3b8', fontSize: '14px' }}>35% complete</span>
          </div>
        </div>

        <button
          onClick={() => navigate('/read')}
          className="btn-primary"
          style={{ fontSize: '18px', padding: '16px 32px' }}
        >
          <BookOpen size={22} />
          Start Reading
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Quick Actions */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px',
        marginTop: '32px'
      }}>
        {[
          { icon: BookOpen, label: 'Library', color: '#3b82f6', path: '/library' },
          { icon: Target, label: 'Practice', color: '#10b981', path: '/practice' },
          { icon: Clock, label: 'Progress', color: '#f59e0b', path: '/progress' },
          { icon: Award, label: 'Awards', color: '#ec4899', path: '/awards' },
        ].map((action, i) => (
          <button
            key={action.label}
            onClick={() => navigate(action.path)}
            className="card animate-in"
            style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              animationDelay: `${500 + i * 100}ms`
            }}
          >
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: `linear-gradient(135deg, ${action.color}, ${action.color}99)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <action.icon size={24} color="white" />
            </div>
            <span style={{ fontSize: '14px', fontWeight: '500' }}>{action.label}</span>
          </button>
        ))}
      </div>

    </div>
  );
};

export default Dashboard;
