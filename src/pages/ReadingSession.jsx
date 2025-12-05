import React, { useMemo, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Mic, Eye, MicOff, RefreshCw, AlertCircle, Sparkles, Volume2, CheckCircle } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSpeechRecognition } from '../modules/listen/useSpeechRecognition';
import { analyzeReading, getSessionScore } from '../modules/listen/textComparison';
import { useFaceTracker } from '../modules/observe/useFaceTracker';
import { useDifficultyEngine } from '../modules/adapt/difficultyEngine';
import { useTTS } from '../modules/assist/useTTS';
import { useMentor } from '../modules/mentor/useMentor';
import { getBook } from '../data/books';
import { saveSession } from '../modules/analytics/learningAnalytics';

const ReadingSession = () => {
    const navigate = useNavigate();
    const { bookId } = useParams();
    const [sessionComplete, setSessionComplete] = useState(false);
    const [sessionSaved, setSessionSaved] = useState(false);
    const sessionStartTime = useRef(Date.now());

    const {
        isListening,
        transcript,
        interimTranscript,
        startListening,
        stopListening,
        resetTranscript
    } = useSpeechRecognition();

    const { videoRef, isTracking, focusScore, isDistracted } = useFaceTracker();
    const { speak } = useTTS();

    const book = getBook(bookId || 'little-prince');
    const chapter = book.chapters[0];
    const targetText = chapter.text;

    const wordStatuses = useMemo(() => {
        const fullTranscript = transcript + ' ' + interimTranscript;
        return analyzeReading(targetText, fullTranscript);
    }, [transcript, interimTranscript, targetText]);

    const { fontSize, lineHeight, letterSpacing } = useDifficultyEngine(focusScore, wordStatuses);
    const { messages } = useMentor(focusScore, wordStatuses, isListening);

    const sessionScore = useMemo(() => getSessionScore(wordStatuses), [wordStatuses]);

    const correctWords = wordStatuses.filter(w => w.status === 'correct').length;
    const totalWords = wordStatuses.length;
    const progress = totalWords > 0 ? (correctWords / totalWords) * 100 : 0;

    // Check for session completion
    useEffect(() => {
        if (progress >= 80 && !sessionComplete && transcript.length > 10) {
            setSessionComplete(true);
        }
    }, [progress, sessionComplete, transcript]);

    // Save session when complete or when leaving
    const handleSaveSession = () => {
        if (sessionSaved || transcript.length < 5) return;

        const duration = Math.round((Date.now() - sessionStartTime.current) / 1000 / 60); // in minutes

        saveSession({
            bookId: book.id,
            bookTitle: book.title,
            chapterTitle: chapter.title,
            wordsRead: correctWords,
            totalWords: totalWords,
            accuracy: sessionScore.accuracy,
            avgConfidence: sessionScore.avgConfidence,
            focusScore: focusScore,
            duration: duration || 1
        });

        setSessionSaved(true);
    };

    const toggleListening = () => {
        if (isListening) {
            stopListening();
            // Save when stopping
            if (transcript.length > 10) {
                handleSaveSession();
            }
        } else {
            startListening();
            sessionStartTime.current = Date.now();
        }
    };

    const handleReset = () => {
        stopListening();
        resetTranscript();
        setSessionComplete(false);
        setSessionSaved(false);
        sessionStartTime.current = Date.now();
    };

    const handleBack = () => {
        if (transcript.length > 10 && !sessionSaved) {
            handleSaveSession();
        }
        navigate('/');
    };

    const getWordStyle = (status, confidence) => {
        const base = {
            padding: '8px 16px',
            borderRadius: '10px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            fontSize: '20px',
            fontWeight: '500',
            position: 'relative'
        };

        if (status === 'correct') {
            return { ...base, background: 'rgba(16, 185, 129, 0.2)', color: '#6ee7b7', border: '1px solid rgba(16, 185, 129, 0.3)' };
        }
        if (status === 'mispronounced') {
            return { ...base, background: 'rgba(245, 158, 11, 0.2)', color: '#fcd34d', border: '1px solid rgba(245, 158, 11, 0.3)' };
        }
        if (status === 'skipped') {
            return { ...base, background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5', border: '1px solid rgba(239, 68, 68, 0.3)', opacity: 0.6 };
        }
        return { ...base, background: 'rgba(255, 255, 255, 0.05)', color: 'rgba(255, 255, 255, 0.8)', border: '1px solid rgba(255, 255, 255, 0.1)' };
    };

    return (
        <div style={{ minHeight: '100vh', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Session Complete Modal */}
            {sessionComplete && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 100
                }}>
                    <div className="card" style={{ padding: '40px', textAlign: 'center', maxWidth: '400px' }}>
                        <CheckCircle size={64} color="#10b981" style={{ marginBottom: '20px' }} />
                        <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '12px' }}>Great Job! 🎉</h2>
                        <p style={{ color: '#94a3b8', marginBottom: '24px' }}>You completed this reading session!</p>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                            <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '16px', borderRadius: '12px' }}>
                                <p style={{ fontSize: '24px', fontWeight: '700', color: '#6ee7b7' }}>{sessionScore.accuracy}%</p>
                                <p style={{ fontSize: '12px', color: '#94a3b8' }}>Accuracy</p>
                            </div>
                            <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '16px', borderRadius: '12px' }}>
                                <p style={{ fontSize: '24px', fontWeight: '700', color: '#a5b4fc' }}>{sessionScore.avgConfidence}%</p>
                                <p style={{ fontSize: '12px', color: '#94a3b8' }}>Confidence</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button
                                onClick={handleReset}
                                style={{
                                    flex: 1,
                                    padding: '14px',
                                    borderRadius: '12px',
                                    background: 'rgba(255,255,255,0.1)',
                                    color: 'white',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    border: 'none'
                                }}
                            >
                                Try Again
                            </button>
                            <button
                                onClick={handleBack}
                                className="btn-primary"
                                style={{ flex: 1 }}
                            >
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <header className="card" style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                    onClick={handleBack}
                    style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94a3b8', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: 'rgba(255,255,255,0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <ArrowLeft size={20} />
                    </div>
                    <span style={{ fontWeight: '500' }}>Back</span>
                </button>

                <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '16px', fontWeight: '600' }}>{book.title}</p>
                    <p style={{ fontSize: '12px', color: '#94a3b8' }}>{chapter.title}</p>
                </div>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 20px',
                    borderRadius: '12px',
                    background: isDistracted ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                    border: `1px solid ${isDistracted ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                    color: isDistracted ? '#fca5a5' : '#6ee7b7'
                }}>
                    {isDistracted ? <AlertCircle size={18} /> : <Eye size={18} />}
                    <span style={{ fontWeight: '600' }}>
                        {isTracking ? (isDistracted ? 'Look at screen' : 'Focused') : 'Starting...'}
                    </span>
                </div>
            </header>

            {/* Main Content */}
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '280px 1fr', gap: '24px' }}>

                {/* Sidebar */}
                <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    {/* AI Mentor */}
                    <div className="card" style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                            <div style={{
                                width: '44px',
                                height: '44px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, #6366f1, #ec4899)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <Sparkles size={22} color="white" />
                            </div>
                            <div>
                                <p style={{ fontWeight: '600', fontSize: '15px' }}>AI Mentor</p>
                                <p style={{ fontSize: '12px', color: '#10b981' }}>Online</p>
                            </div>
                        </div>

                        <div style={{
                            flex: 1,
                            overflowY: 'auto',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px',
                            padding: '12px',
                            background: 'rgba(0,0,0,0.2)',
                            borderRadius: '12px',
                            maxHeight: '300px'
                        }}>
                            {messages.map((msg) => (
                                <div key={msg.id} style={{ display: 'flex', gap: '10px' }}>
                                    <div style={{
                                        width: '28px',
                                        height: '28px',
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #818cf8, #f472b6)',
                                        flexShrink: 0
                                    }} />
                                    <div style={{
                                        padding: '10px 14px',
                                        borderRadius: '12px',
                                        borderTopLeftRadius: '4px',
                                        fontSize: '14px',
                                        lineHeight: 1.5,
                                        background: msg.type === 'warning' ? 'rgba(245, 158, 11, 0.15)' :
                                            msg.type === 'success' ? 'rgba(16, 185, 129, 0.15)' :
                                                'rgba(255, 255, 255, 0.05)',
                                        color: msg.type === 'warning' ? '#fcd34d' :
                                            msg.type === 'success' ? '#6ee7b7' : '#e2e8f0'
                                    }}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Camera */}
                    <div className="card" style={{ padding: '16px' }}>
                        <div style={{
                            aspectRatio: '16/9',
                            background: '#0a0a0f',
                            borderRadius: '10px',
                            overflow: 'hidden',
                            position: 'relative'
                        }}>
                            <video
                                ref={videoRef}
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                autoPlay
                                playsInline
                                muted
                            />
                            <div style={{
                                position: 'absolute',
                                top: '10px',
                                left: '10px',
                                padding: '6px 12px',
                                borderRadius: '20px',
                                background: isTracking ? 'rgba(16, 185, 129, 0.3)' : 'rgba(255,255,255,0.1)',
                                fontSize: '12px',
                                color: isTracking ? '#6ee7b7' : '#94a3b8'
                            }}>
                                {isTracking ? '● Live' : 'Connecting...'}
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Reading Area */}
                <main className="card" style={{ padding: '40px', display: 'flex', flexDirection: 'column', position: 'relative' }}>

                    {/* Progress */}
                    <div style={{ marginBottom: '40px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                            <span style={{ fontSize: '14px', color: '#94a3b8' }}>Progress</span>
                            <span style={{ fontSize: '14px', fontWeight: '600' }}>{correctWords}/{totalWords} words • {sessionScore.avgConfidence}% confidence</span>
                        </div>
                        <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{
                                height: '100%',
                                width: `${progress}%`,
                                background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
                                borderRadius: '4px',
                                transition: 'width 0.5s ease'
                            }} />
                        </div>
                    </div>

                    {/* Words */}
                    <div style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '16px',
                            maxWidth: '800px',
                            justifyContent: 'flex-start'
                        }}>
                            {wordStatuses.map((item, index) => (
                                <span
                                    key={index}
                                    onClick={() => speak(item.word)}
                                    style={getWordStyle(item.status, item.confidence)}
                                    title={item.confidence > 0 ? `${item.confidence}% confidence` : 'Click to hear pronunciation'}
                                >
                                    {item.word}
                                    {item.confidence > 0 && (
                                        <span style={{
                                            position: 'absolute',
                                            top: '-8px',
                                            right: '-8px',
                                            fontSize: '10px',
                                            background: item.confidence >= 95 ? '#10b981' : '#f59e0b',
                                            color: 'white',
                                            padding: '2px 6px',
                                            borderRadius: '10px',
                                            fontWeight: '600'
                                        }}>
                                            {item.confidence}%
                                        </span>
                                    )}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Transcript */}
                    {interimTranscript && (
                        <div style={{
                            textAlign: 'center',
                            padding: '12px 24px',
                            background: 'rgba(99, 102, 241, 0.15)',
                            borderRadius: '20px',
                            margin: '20px auto 0',
                            fontSize: '14px',
                            color: '#a5b4fc'
                        }}>
                            🎤 "{interimTranscript}"
                        </div>
                    )}

                    {/* Controls */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '24px',
                        marginTop: '40px'
                    }}>
                        <button
                            onClick={handleReset}
                            style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '16px',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#94a3b8',
                                cursor: 'pointer'
                            }}
                        >
                            <RefreshCw size={22} />
                        </button>

                        <button
                            onClick={toggleListening}
                            style={{
                                width: '80px',
                                height: '80px',
                                borderRadius: '24px',
                                background: isListening
                                    ? 'linear-gradient(135deg, #ef4444, #ec4899)'
                                    : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: isListening
                                    ? '0 0 40px rgba(239, 68, 68, 0.4)'
                                    : '0 0 40px rgba(99, 102, 241, 0.4)',
                                cursor: 'pointer',
                                border: 'none'
                            }}
                        >
                            {isListening ? <MicOff size={36} color="white" /> : <Mic size={36} color="white" />}
                        </button>

                        <button
                            onClick={() => speak(targetText)}
                            style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '16px',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#94a3b8',
                                cursor: 'pointer'
                            }}
                        >
                            <Volume2 size={22} />
                        </button>
                    </div>
                </main>

            </div>
        </div>
    );
};

export default ReadingSession;
