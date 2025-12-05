import { useState, useEffect } from 'react';

export const useMentor = (focusScore, wordStatuses, isListening) => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Hi Alex! I'm ready to listen. Read at your own pace.", type: 'neutral' }
    ]);

    useEffect(() => {
        // Logic to add messages based on state changes

        // 1. Distraction Check
        if (focusScore < 50) {
            addMessage("I noticed you looking away. Let's focus on the text together!", 'warning');
        }

        // 2. Performance Check (Positive Reinforcement)
        const correctCount = wordStatuses.filter(w => w.status === 'correct').length;
        if (correctCount > 0 && correctCount % 5 === 0) {
            // Only trigger occasionally
            const praises = ["Great job!", "You're doing amazing!", "Keep it up!", "Nice pronunciation!"];
            const randomPraise = praises[Math.floor(Math.random() * praises.length)];
            addMessage(randomPraise, 'success');
        }

    }, [focusScore, wordStatuses]); // Dependencies need careful management to avoid spam

    const addMessage = (text, type = 'neutral') => {
        setMessages(prev => {
            // Avoid duplicate recent messages
            const lastMsg = prev[prev.length - 1];
            if (lastMsg && lastMsg.text === text) return prev;

            return [...prev.slice(-4), { id: Date.now(), text, type }]; // Keep last 5
        });
    };

    return { messages };
};
