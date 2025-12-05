import { useState, useEffect, useRef, useCallback } from 'react';

export const useSpeechRecognition = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [interimTranscript, setInterimTranscript] = useState('');
    const [error, setError] = useState(null);
    const recognitionRef = useRef(null);
    const shouldRestartRef = useRef(false);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            setError('Speech recognition not supported in this browser.');
            console.warn('Speech recognition not supported.');
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            setIsListening(true);
            setError(null);
            console.log('🎤 Speech recognition started');
        };

        recognition.onend = () => {
            console.log('🎤 Speech recognition ended');
            // Auto-restart if we should still be listening
            if (shouldRestartRef.current) {
                console.log('🔄 Auto-restarting speech recognition...');
                setTimeout(() => {
                    try {
                        recognition.start();
                    } catch (e) {
                        console.warn('Could not restart:', e);
                        setIsListening(false);
                        shouldRestartRef.current = false;
                    }
                }, 100);
            } else {
                setIsListening(false);
            }
        };

        recognition.onresult = (event) => {
            let finalTranscript = '';
            let interimText = '';

            for (let i = 0; i < event.results.length; i++) {
                const result = event.results[i];
                if (result.isFinal) {
                    finalTranscript += result[0].transcript + ' ';
                } else {
                    interimText += result[0].transcript;
                }
            }

            // Update transcript with all final results
            if (finalTranscript) {
                setTranscript(finalTranscript.trim());
                console.log('📝 Final transcript:', finalTranscript.trim());
            }
            setInterimTranscript(interimText);
        };

        recognition.onerror = (event) => {
            console.warn('Speech recognition error:', event.error);

            // Don't stop on network errors - just retry
            if (event.error === 'network') {
                setError('Network issue - retrying...');
                // Will auto-restart via onend
                return;
            }

            if (event.error === 'no-speech') {
                // This is normal - user just isn't speaking
                return;
            }

            if (event.error === 'aborted') {
                // User or system stopped it
                return;
            }

            setError(`Error: ${event.error}`);
        };

        recognitionRef.current = recognition;

        return () => {
            shouldRestartRef.current = false;
            if (recognitionRef.current) {
                try {
                    recognitionRef.current.stop();
                } catch (e) {
                    // Ignore
                }
            }
        };
    }, []);

    const startListening = useCallback(() => {
        if (recognitionRef.current && !isListening) {
            try {
                shouldRestartRef.current = true;
                recognitionRef.current.start();
            } catch (e) {
                console.error("Error starting recognition:", e);
                // If already started, that's fine
                if (e.message && e.message.includes('already started')) {
                    setIsListening(true);
                }
            }
        }
    }, [isListening]);

    const stopListening = useCallback(() => {
        shouldRestartRef.current = false;
        if (recognitionRef.current) {
            try {
                recognitionRef.current.stop();
            } catch (e) {
                // Ignore
            }
        }
        setIsListening(false);
    }, []);

    const resetTranscript = useCallback(() => {
        setTranscript('');
        setInterimTranscript('');
        setError(null);
    }, []);

    return {
        isListening,
        transcript,
        interimTranscript,
        error,
        startListening,
        stopListening,
        resetTranscript
    };
};
