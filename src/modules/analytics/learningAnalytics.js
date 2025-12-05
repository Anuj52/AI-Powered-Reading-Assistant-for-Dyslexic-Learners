// Learning Analytics Module
// Stores session data and calculates improvement metrics

const STORAGE_KEY = 'reading_assistant_analytics';

// Get all stored sessions
export const getSessions = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
};

// Save a reading session
export const saveSession = (sessionData) => {
    const sessions = getSessions();
    const newSession = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...sessionData
    };
    sessions.push(newSession);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    return newSession;
};

// Calculate improvement metrics
export const getAnalytics = () => {
    const sessions = getSessions();

    if (sessions.length === 0) {
        return {
            totalSessions: 0,
            totalWordsRead: 0,
            averageAccuracy: 0,
            averageFocusScore: 0,
            improvementRate: 0,
            weeklyProgress: [],
            recentTrend: 'neutral'
        };
    }

    // Basic metrics
    const totalSessions = sessions.length;
    const totalWordsRead = sessions.reduce((sum, s) => sum + (s.wordsRead || 0), 0);
    const averageAccuracy = sessions.reduce((sum, s) => sum + (s.accuracy || 0), 0) / totalSessions;
    const averageFocusScore = sessions.reduce((sum, s) => sum + (s.focusScore || 0), 0) / totalSessions;

    // Calculate improvement rate (compare first 3 vs last 3 sessions)
    let improvementRate = 0;
    if (sessions.length >= 6) {
        const first3 = sessions.slice(0, 3);
        const last3 = sessions.slice(-3);
        const first3Avg = first3.reduce((sum, s) => sum + (s.accuracy || 0), 0) / 3;
        const last3Avg = last3.reduce((sum, s) => sum + (s.accuracy || 0), 0) / 3;
        improvementRate = ((last3Avg - first3Avg) / first3Avg) * 100;
    }

    // Weekly progress (last 7 days)
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const weeklyProgress = sessions
        .filter(s => new Date(s.timestamp).getTime() > weekAgo)
        .map(s => ({
            date: new Date(s.timestamp).toLocaleDateString(),
            accuracy: s.accuracy || 0,
            wordsRead: s.wordsRead || 0
        }));

    // Recent trend
    let recentTrend = 'neutral';
    if (sessions.length >= 2) {
        const recent = sessions[sessions.length - 1].accuracy || 0;
        const previous = sessions[sessions.length - 2].accuracy || 0;
        if (recent > previous + 5) recentTrend = 'improving';
        else if (recent < previous - 5) recentTrend = 'declining';
    }

    return {
        totalSessions,
        totalWordsRead,
        averageAccuracy: Math.round(averageAccuracy),
        averageFocusScore: Math.round(averageFocusScore),
        improvementRate: Math.round(improvementRate),
        weeklyProgress,
        recentTrend
    };
};

// Predict optimal difficulty based on historical performance
export const predictDifficulty = () => {
    const analytics = getAnalytics();

    // ML-inspired rule-based prediction
    // In production, this could be a trained model

    let recommendedLevel = 'medium';
    let confidence = 0.7;

    if (analytics.averageAccuracy >= 90 && analytics.averageFocusScore >= 80) {
        recommendedLevel = 'hard';
        confidence = 0.85;
    } else if (analytics.averageAccuracy >= 75 && analytics.averageFocusScore >= 60) {
        recommendedLevel = 'medium';
        confidence = 0.8;
    } else if (analytics.averageAccuracy < 60 || analytics.averageFocusScore < 40) {
        recommendedLevel = 'easy';
        confidence = 0.9;
    }

    // Adjust based on trend
    if (analytics.recentTrend === 'improving') {
        confidence += 0.05;
    } else if (analytics.recentTrend === 'declining') {
        // Suggest easier content
        if (recommendedLevel === 'hard') recommendedLevel = 'medium';
        else if (recommendedLevel === 'medium') recommendedLevel = 'easy';
    }

    return {
        level: recommendedLevel,
        confidence: Math.min(0.95, confidence),
        reasoning: `Based on ${analytics.totalSessions} sessions with ${analytics.averageAccuracy}% avg accuracy`
    };
};

// Clear all data (for testing)
export const clearAnalytics = () => {
    localStorage.removeItem(STORAGE_KEY);
};
