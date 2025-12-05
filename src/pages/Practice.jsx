import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Target, Play } from 'lucide-react';

const Practice = () => {
    const navigate = useNavigate();

    const exercises = [
        { id: 1, title: 'Vowel Sounds', description: 'Practice long and short vowel sounds', duration: '5 min', type: 'Phonics' },
        { id: 2, title: 'Sight Words', description: 'Common words to recognize instantly', duration: '10 min', type: 'Vocabulary' },
        { id: 3, title: 'Rhyming Words', description: 'Find words that sound alike', duration: '5 min', type: 'Phonics' },
        { id: 4, title: 'Syllable Counting', description: 'Break words into syllables', duration: '8 min', type: 'Skills' },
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

            <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '8px' }}>🎯 Practice</h1>
            <p style={{ color: '#94a3b8', marginBottom: '32px' }}>Skill-building exercises for better reading</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {exercises.map(exercise => (
                    <div
                        key={exercise.id}
                        className="card"
                        style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <div style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '14px',
                                background: 'linear-gradient(135deg, #10b981, #14b8a6)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Target size={28} color="white" />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>{exercise.title}</h3>
                                <p style={{ color: '#94a3b8', fontSize: '14px' }}>{exercise.description}</p>
                                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                                    <span style={{ fontSize: '12px', color: '#6ee7b7' }}>{exercise.duration}</span>
                                    <span style={{ fontSize: '12px', color: '#a5b4fc' }}>{exercise.type}</span>
                                </div>
                            </div>
                        </div>
                        <button
                            className="btn-primary"
                            style={{ padding: '12px 24px' }}
                            onClick={() => navigate('/read')}
                        >
                            <Play size={18} />
                            Start
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Practice;
