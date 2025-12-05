import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Award, Star, Zap, BookOpen, Target, Clock } from 'lucide-react';

const Awards = () => {
    const navigate = useNavigate();

    const badges = [
        { id: 1, icon: Star, title: 'First Steps', description: 'Complete your first reading session', earned: true, color: '#f59e0b' },
        { id: 2, icon: Zap, title: '3-Day Streak', description: 'Read for 3 days in a row', earned: true, color: '#6366f1' },
        { id: 3, icon: BookOpen, title: 'Bookworm', description: 'Finish reading a complete book', earned: true, color: '#10b981' },
        { id: 4, icon: Target, title: 'Sharp Shooter', description: 'Get 90% accuracy in a session', earned: false, color: '#ec4899' },
        { id: 5, icon: Clock, title: 'Dedicated Reader', description: 'Read for 30 minutes in one session', earned: false, color: '#8b5cf6' },
        { id: 6, icon: Award, title: 'Champion', description: 'Earn all other badges', earned: false, color: '#f97316' },
    ];

    return (
        <div style={{ minHeight: '100vh', padding: '32px', maxWidth: '1000px', margin: '0 auto' }}>
            <button
                onClick={() => navigate('/')}
                style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94a3b8', marginBottom: '32px' }}
            >
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '8px' }}>🏆 Awards</h1>
            <p style={{ color: '#94a3b8', marginBottom: '32px' }}>Badges earned: 3 of 6</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                {badges.map(badge => (
                    <div
                        key={badge.id}
                        className="card"
                        style={{
                            padding: '32px',
                            textAlign: 'center',
                            opacity: badge.earned ? 1 : 0.5,
                            filter: badge.earned ? 'none' : 'grayscale(100%)'
                        }}
                    >
                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            background: `linear-gradient(135deg, ${badge.color}, ${badge.color}99)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 20px',
                            boxShadow: badge.earned ? `0 0 30px ${badge.color}40` : 'none'
                        }}>
                            <badge.icon size={36} color="white" />
                        </div>
                        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>{badge.title}</h3>
                        <p style={{ color: '#94a3b8', fontSize: '14px' }}>{badge.description}</p>
                        {badge.earned && (
                            <span style={{
                                display: 'inline-block',
                                marginTop: '16px',
                                padding: '6px 16px',
                                borderRadius: '20px',
                                background: 'rgba(16, 185, 129, 0.2)',
                                color: '#6ee7b7',
                                fontSize: '12px',
                                fontWeight: '600'
                            }}>
                                ✓ Earned
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Awards;
