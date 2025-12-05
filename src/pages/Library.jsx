import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { getAllBooks } from '../data/books';

const Library = () => {
    const navigate = useNavigate();
    const books = getAllBooks();

    const getProgress = (bookId) => {
        // In a real app, this would come from localStorage or a database
        const progress = { 'little-prince': 35, 'giving-tree': 100 };
        return progress[bookId] || 0;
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

            <h1 style={{ fontSize: '36px', fontWeight: '700', marginBottom: '8px' }}>📚 My Library</h1>
            <p style={{ color: '#94a3b8', marginBottom: '32px' }}>Choose a book to start reading</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
                {books.map(book => {
                    const progress = getProgress(book.id);
                    return (
                        <div
                            key={book.id}
                            className="card"
                            style={{ padding: '24px', cursor: 'pointer', transition: 'transform 0.2s' }}
                            onClick={() => navigate(`/read/${book.id}`)}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                                <BookOpen size={32} color="#6366f1" />
                                <span style={{
                                    padding: '4px 12px',
                                    borderRadius: '20px',
                                    fontSize: '12px',
                                    background: progress === 100 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                                    color: progress === 100 ? '#6ee7b7' : '#a5b4fc'
                                }}>
                                    {progress === 100 ? 'Completed' : progress > 0 ? 'In Progress' : 'New'}
                                </span>
                            </div>
                            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>{book.title}</h3>
                            <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '16px' }}>{book.author}</p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                                    <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, #6366f1, #8b5cf6)', borderRadius: '3px' }} />
                                </div>
                                <span style={{ fontSize: '12px', color: '#94a3b8' }}>{progress}%</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Library;
