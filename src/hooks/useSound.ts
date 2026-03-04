"use client";

import { useEffect, useState, useCallback } from "react";

type SoundType = "correct" | "incorrect" | "success" | "click";

// We'll use simple synthetic sounds using the Web Audio API
// to avoid needing external audio files for the prototype.
export function useSound() {
    const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

    useEffect(() => {
        // Initialize AudioContext only on first user interaction
        // to comply with browser autoplay policies
        const initAudio = () => {
            if (!audioCtx) {
                const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
                setAudioCtx(ctx);
            }
        };

        window.addEventListener("click", initAudio, { once: true });
        return () => window.removeEventListener("click", initAudio);
    }, [audioCtx]);

    const playSound = useCallback(
        (type: SoundType) => {
            if (!audioCtx) return;

            const osc = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();

            osc.connect(gainNode);
            gainNode.connect(audioCtx.destination);

            const now = audioCtx.currentTime;

            switch (type) {
                case "correct":
                    // Happy ding
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(523.25, now); // C5
                    osc.frequency.exponentialRampToValueAtTime(880, now + 0.1); // A5
                    gainNode.gain.setValueAtTime(0.3, now);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
                    osc.start(now);
                    osc.stop(now + 0.3);
                    break;

                case "incorrect":
                    // Low buzz
                    osc.type = "sawtooth";
                    osc.frequency.setValueAtTime(150, now);
                    osc.frequency.exponentialRampToValueAtTime(100, now + 0.3);
                    gainNode.gain.setValueAtTime(0.3, now);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
                    osc.start(now);
                    osc.stop(now + 0.3);
                    break;

                case "success":
                    // Triumphant arpeggio
                    osc.type = "triangle";

                    // C Major arpeggio
                    osc.frequency.setValueAtTime(523.25, now); // C5
                    osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
                    osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
                    osc.frequency.setValueAtTime(1046.50, now + 0.3); // C6

                    gainNode.gain.setValueAtTime(0, now);
                    gainNode.gain.linearRampToValueAtTime(0.4, now + 0.1);
                    gainNode.gain.setValueAtTime(0.4, now + 0.4);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.8);

                    osc.start(now);
                    osc.stop(now + 0.8);
                    break;

                case "click":
                    // Soft pop
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(600, now);
                    osc.frequency.exponentialRampToValueAtTime(100, now + 0.05);
                    gainNode.gain.setValueAtTime(0.2, now);
                    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
                    osc.start(now);
                    osc.stop(now + 0.05);
                    break;
            }
        },
        [audioCtx]
    );

    return playSound;
}
