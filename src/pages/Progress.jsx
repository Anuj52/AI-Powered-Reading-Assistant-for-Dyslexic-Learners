import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Target, Clock, Award, Brain, BarChart2 } from 'lucide-react';
import { getAnalytics, predictDifficulty, getSessions } from '../modules/analytics/learningAnalytics';

const Progress = () => {
    const navigate = useNavigate();
    const analytics = getAnalytics();
    const prediction = predictDifficulty();
    const sessions = getSessions().slice(-10).reverse(); // Last 10 sessions

    const getTrendIcon = () => {
        if (analytics.recentTrend === 'improving') return '📈';
        if (analytics.recentTrend === 'declining') return '📉';
        return '➡️';
    };

    return (
        <div style={{ minHeight: '100vh', padding: '32px', maxWidth: '1000px', margin: '0 auto' }}>
            <button
                onClick={() => navigate('/')}
                style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94a3b8', marginBottom: '32px' }}
            >
                <ArrowLeft size={20} />
                <span>Back to Dashboard</span>
            </button>

            <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '8px' }}>📊 Learning Analytics</h1>
            <p style={{ color: '#94a3b8', marginBottom: '32px' }}>Track your reading improvement over time</p>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '32px' }}>
                {[
                    { icon: BarChart2, label: 'Total Sessions', value: analytics.totalSessions, color: '#6366f1' },
                    { icon: Target, label: 'Avg Accuracy', value: `${analytics.averageAccuracy}%`, color: '#10b981' },
                    { icon: Brain, label: 'Avg Focus', value: `${analytics.averageFocusScore}%`, color: '#f59e0b' },
                    { icon: TrendingUp, label: 'Improvement', value: `${analytics.improvementRate > 0 ? '+' : ''}${analytics.improvementRate}%`, color: '#ec4899' },
                ].map((stat) => (
                    <div key={stat.label} className="card" style={{ padding: '20px' }}>
                        <stat.icon size={24} color={stat.color} style={{ marginBottom: '12px' }} />
                        <p style={{ color: '#94a3b8', fontSize: '12px', marginBottom: '4px' }}>{stat.label}</p>
                        <p style={{ fontSize: '24px', fontWeight: '700' }}>{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* ML Prediction Card */}
            <div className="card" style={{ padding: '24px', marginBottom: '32px', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <Brain size={24} color="#8b5cf6" />
                    <h3 style={{ fontSize: '18px', fontWeight: '600' }}>AI Difficulty Prediction</h3>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <p style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '8px' }}>Recommended difficulty level:</p>
                        <p style={{ fontSize: '28px', fontWeight: '700', textTransform: 'capitalize' }}>
                            {prediction.level}
                        </p>
                        <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
                            {prediction.reasoning}
                        </p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{
                            width: '80px',
                            height: '80px',
                            borderRadius: '50%',
                            background: `conic-gradient(#8b5cf6 ${prediction.confidence * 360}deg, rgba(255,255,255,0.1) 0deg)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                background: '#1a1a2e',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '14px',
                                fontWeight: '600'
                            }}>
                                {Math.round(prediction.confidence * 100)}%
                            </div>
                        </div>
                        <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '8px' }}>Confidence</p>
                    </div>
                </div>
            </div>

            {/* Recent Sessions */}
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px' }}>
                Recent Sessions {getTrendIcon()}
            </h3>

            {sessions.length === 0 ? (
                <div className="card" style={{ padding: '40px', textAlign: 'center' }}>
                    <p style={{ color: '#94a3b8' }}>No sessions recorded yet. Start reading to track your progress!</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {sessions.map((session, i) => (
                        <div key={session.id} className="card" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '10px',
                                    background: session.accuracy >= 80 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '14px',
                                    fontWeight: '600',
                                    color: session.accuracy >= 80 ? '#6ee7b7' : '#fcd34d'
                                }}>
                                    {session.accuracy}%
                                </div>
                                <div>
                                    <p style={{ fontWeight: '500' }}>{session.bookTitle || 'Reading Session'}</p>
                                    <p style={{ fontSize: '12px', color: '#94a3b8' }}>
                                        {new Date(session.timestamp).toLocaleDateString()} • {session.wordsRead} words
                                    </p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '24px', fontSize: '14px', color: '#94a3b8' }}>
                                <span>Focus: {session.focusScore}%</span>
                                <span>Confidence: {session.avgConfidence}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Progress;
