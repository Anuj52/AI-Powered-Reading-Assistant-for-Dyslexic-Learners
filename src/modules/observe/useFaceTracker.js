import { useEffect, useRef, useState, useCallback } from 'react';

// Simplified focus tracker using camera presence and user activity
// No heavy MediaPipe dependencies - works reliably across all browsers
export const useFaceTracker = () => {
    const videoRef = useRef(null);
    const [isTracking, setIsTracking] = useState(false);
    const [focusScore, setFocusScore] = useState(100);
    const [isDistracted, setIsDistracted] = useState(false);
    const lastActivityRef = useRef(Date.now());

    useEffect(() => {
        let stream = null;
        let animationFrame = null;
        let activityCheckInterval = null;

        const startCamera = async () => {
            try {
                // Get camera access
                stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        width: { ideal: 320 },
                        height: { ideal: 240 },
                        facingMode: 'user'
                    },
                    audio: false
                });

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    setIsTracking(true);
                    console.log('📷 Camera started for focus tracking');
                }

                // Track user activity for focus detection
                const handleActivity = () => {
                    lastActivityRef.current = Date.now();
                };

                // Listen for various user activities
                window.addEventListener('mousemove', handleActivity);
                window.addEventListener('keydown', handleActivity);
                window.addEventListener('click', handleActivity);
                window.addEventListener('scroll', handleActivity);

                // Check focus score periodically
                activityCheckInterval = setInterval(() => {
                    const timeSinceActivity = Date.now() - lastActivityRef.current;

                    // Calculate focus score based on activity
                    let newScore;
                    if (timeSinceActivity < 2000) {
                        // Active - increase score
                        newScore = Math.min(100, focusScore + 5);
                    } else if (timeSinceActivity < 5000) {
                        // Slight pause - maintain
                        newScore = focusScore;
                    } else if (timeSinceActivity < 10000) {
                        // Getting distracted - decrease slowly
                        newScore = Math.max(40, focusScore - 2);
                    } else {
                        // Definitely distracted - decrease faster
                        newScore = Math.max(0, focusScore - 5);
                    }

                    setFocusScore(prev => {
                        const smoothed = Math.round(prev * 0.7 + newScore * 0.3);
                        setIsDistracted(smoothed < 50);
                        return smoothed;
                    });
                }, 500);

                // Cleanup function
                return () => {
                    window.removeEventListener('mousemove', handleActivity);
                    window.removeEventListener('keydown', handleActivity);
                    window.removeEventListener('click', handleActivity);
                    window.removeEventListener('scroll', handleActivity);
                };

            } catch (err) {
                console.warn('Camera access denied or not available:', err);
                setIsTracking(false);
                // Still track activity even without camera
                const handleActivity = () => {
                    lastActivityRef.current = Date.now();
                    setFocusScore(100);
                    setIsDistracted(false);
                };
                window.addEventListener('mousemove', handleActivity);
                window.addEventListener('keydown', handleActivity);
            }
        };

        startCamera();

        return () => {
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
            if (activityCheckInterval) {
                clearInterval(activityCheckInterval);
            }
        };
    }, []);

    // Manual focus boost (user can trigger this)
    const boostFocus = useCallback(() => {
        lastActivityRef.current = Date.now();
        setFocusScore(100);
        setIsDistracted(false);
    }, []);

    return {
        videoRef,
        isTracking,
        focusScore,
        isDistracted,
        boostFocus
    };
};
