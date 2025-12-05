import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle, XCircle } from 'lucide-react';

const History = () => {
    const navigate = useNavigate();

    const sessions = [
        { id: 1, book: 'The Little Prince', chapter: 'Chapter 3', date: 'Today', duration: '12 min', wordsRead: 45, accuracy: 87 },
        { id: 2, book: 'The Little Prince', chapter: 'Chapter 2', date: 'Yesterday', duration: '15 min', wordsRead: 62, accuracy: 82 },
        { id: 3, book: 'The Little Prince', chapter: 'Chapter 1', date: '2 days ago', duration: '18 min', wordsRead: 78, accuracy: 79 },
        { id: 4, book: 'The Giving Tree', chapter: 'Complete', date: '3 days ago', duration: '25 min', wordsRead: 120, accuracy: 91 },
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

            <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '8px' }}>📊 Reading History</h1>
            <p style={{ color: '#94a3b8', marginBottom: '32px' }}>Your past reading sessions</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {sessions.map(session => (
                    <div
                        key={session.id}
                        className="card"
                        style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: session.accuracy >= 85 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {session.accuracy >= 85 ? (
                                    <CheckCircle size={24} color="#6ee7b7" />
                                ) : (
                                    <Clock size={24} color="#fcd34d" />
                                )}
                            </div>
                            <div>
                                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '2px' }}>{session.book}</h3>
                                <p style={{ color: '#94a3b8', fontSize: '14px' }}>{session.chapter}</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '32px', color: '#94a3b8', fontSize: '14px' }}>
                            <span>{session.date}</span>
                            <span>{session.duration}</span>
                            <span>{session.wordsRead} words</span>
                            <span style={{
                                color: session.accuracy >= 85 ? '#6ee7b7' : '#fcd34d',
                                fontWeight: '600'
                            }}>
                                {session.accuracy}% accuracy
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default History;
