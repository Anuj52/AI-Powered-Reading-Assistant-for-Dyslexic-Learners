import { useState, useEffect } from 'react';

export const useDifficultyEngine = (focusScore, wordStatuses) => {
    const [settings, setSettings] = useState({
        fontSize: 'text-4xl md:text-5xl',
        lineHeight: 'leading-tight',
        letterSpacing: 'tracking-normal',
        colorTheme: 'default'
    });

    // Calculate error rate from wordStatuses
    const errorRate = wordStatuses.filter(w => w.status === 'mispronounced' || w.status === 'skipped').length / Math.max(1, wordStatuses.length);

    useEffect(() => {
        // Simple logic:
        // If focus is low (< 60), increase font size and spacing to help attention.
        // If error rate is high (> 20%), increase spacing.

        let newSettings = { ...settings };

        if (focusScore < 60 || errorRate > 0.2) {
            // "Help" mode
            newSettings.fontSize = 'text-5xl md:text-6xl';
            newSettings.lineHeight = 'leading-loose';
            newSettings.letterSpacing = 'tracking-wide';
        } else {
            // "Normal" mode
            newSettings.fontSize = 'text-4xl md:text-5xl';
            newSettings.lineHeight = 'leading-tight';
            newSettings.letterSpacing = 'tracking-normal';
        }

        setSettings(newSettings);
    }, [focusScore, errorRate]);

    return settings;
};
