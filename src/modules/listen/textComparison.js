// Enhanced text comparison with pronunciation confidence scoring
// Uses multiple matching strategies for robust speech analysis

export const analyzeReading = (targetText, transcript) => {
    const normalize = (text) => {
        return text
            .toLowerCase()
            .replace(/[.,!?;:'"()\-]/g, '')
            .replace(/\s+/g, ' ')
            .trim();
    };

    const targetWords = targetText.split(/\s+/).map(w => w.replace(/[.,!?;:'"()\-]/g, ''));
    const transcriptNormalized = normalize(transcript);
    const transcriptWords = transcriptNormalized.split(/\s+/).filter(w => w.length > 0);

    let transcriptIndex = 0;

    return targetWords.map((originalWord, i) => {
        const targetWord = originalWord.toLowerCase().replace(/[.,!?;:'"()\-]/g, '');

        if (transcriptWords.length === 0) {
            return { word: originalWord, status: 'pending', confidence: 0 };
        }

        const searchWindow = 5;
        let found = false;
        let foundAt = -1;
        let matchConfidence = 0;

        for (let j = transcriptIndex; j < Math.min(transcriptIndex + searchWindow, transcriptWords.length); j++) {
            const spokenWord = transcriptWords[j];
            const similarity = calculateSimilarity(spokenWord, targetWord);

            if (similarity >= 0.8) {
                found = true;
                foundAt = j;
                matchConfidence = similarity;
                break;
            }
        }

        if (found) {
            transcriptIndex = foundAt + 1;
            return {
                word: originalWord,
                status: matchConfidence >= 0.95 ? 'correct' : 'mispronounced',
                confidence: Math.round(matchConfidence * 100)
            };
        }

        if (transcriptIndex > i + 2) {
            return { word: originalWord, status: 'skipped', confidence: 0 };
        }

        return { word: originalWord, status: 'pending', confidence: 0 };
    });
};

// Calculate similarity score between two words (0-1)
const calculateSimilarity = (spoken, target) => {
    if (!spoken || !target) return 0;
    if (spoken === target) return 1.0;

    // Check if one contains the other
    if (spoken.includes(target) || target.includes(spoken)) {
        const lengthDiff = Math.abs(spoken.length - target.length);
        if (lengthDiff <= 2) return 0.9;
    }

    // Levenshtein distance based similarity
    const distance = levenshteinDistance(spoken, target);
    const maxLength = Math.max(spoken.length, target.length);
    const similarity = 1 - (distance / maxLength);

    // Phonetic similarity boost for common patterns
    const phoneticBoost = getPhoneticBoost(spoken, target);

    return Math.min(1, similarity + phoneticBoost);
};

// Levenshtein distance calculation
const levenshteinDistance = (a, b) => {
    const matrix = [];

    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
    }
    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
    }

    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }

    return matrix[b.length][a.length];
};

// Phonetic similarity patterns (common speech recognition errors)
const getPhoneticBoost = (spoken, target) => {
    const phoneticPairs = [
        ['th', 'd'], ['th', 't'],
        ['f', 'ph'],
        ['c', 'k'], ['c', 's'],
        ['g', 'j'],
        ['tion', 'shun'],
        ['ing', 'in'],
        ['ed', 'd'], ['ed', 't']
    ];

    let boost = 0;
    for (const [a, b] of phoneticPairs) {
        if ((spoken.includes(a) && target.includes(b)) ||
            (spoken.includes(b) && target.includes(a))) {
            boost += 0.05;
        }
    }

    return Math.min(0.15, boost);
};

// Get overall session score
export const getSessionScore = (wordStatuses) => {
    if (!wordStatuses || wordStatuses.length === 0) return { accuracy: 0, avgConfidence: 0 };

    const correctWords = wordStatuses.filter(w => w.status === 'correct' || w.status === 'mispronounced');
    const accuracy = (correctWords.length / wordStatuses.length) * 100;

    const totalConfidence = wordStatuses.reduce((sum, w) => sum + (w.confidence || 0), 0);
    const avgConfidence = totalConfidence / wordStatuses.length;

    return {
        accuracy: Math.round(accuracy),
        avgConfidence: Math.round(avgConfidence),
        correctCount: wordStatuses.filter(w => w.status === 'correct').length,
        mispronounced: wordStatuses.filter(w => w.status === 'mispronounced').length,
        skipped: wordStatuses.filter(w => w.status === 'skipped').length,
        pending: wordStatuses.filter(w => w.status === 'pending').length
    };
};

export const compareText = analyzeReading;
