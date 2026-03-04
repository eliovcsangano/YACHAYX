"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSound } from "@/hooks/useSound";

interface MatchingPair {
    left: string;
    right: string;
}

interface MatchingProps {
    pairs: MatchingPair[];
    onAnswer: (isCorrect: boolean) => void;
    answered: boolean;
}

export default function Matching({ pairs, onAnswer, answered }: MatchingProps) {
    const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
    const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});
    const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);
    const [showResult, setShowResult] = useState(false);
    const [misses, setMisses] = useState(0);
    const playSound = useSound();

    // Shuffle right side (but keep it stable via state init)
    const [shuffledRight] = useState(() =>
        [...pairs.map((p) => p.right)].sort(() => Math.random() - 0.5)
    );

    const handleLeftClick = useCallback(
        (left: string) => {
            if (showResult || answered || matchedPairs[left]) return;
            setSelectedLeft(selectedLeft === left ? null : left);
            setWrongPair(null);
        },
        [selectedLeft, showResult, answered, matchedPairs, playSound] // Added playSound to dependencies
    );

    const handleRightClick = useCallback(
        (right: string) => {
            if (!selectedLeft || showResult || answered) return;
            // Check if this right is already matched
            if (Object.values(matchedPairs).includes(right)) return;

            playSound("click"); // Play click sound when selecting a right word

            const correctPair = pairs.find((p) => p.left === selectedLeft);
            const isMatch = correctPair?.right === right;

            if (isMatch) {
                playSound("correct"); // Play correct sound
                const newMatched = { ...matchedPairs, [selectedLeft]: right };
                setMatchedPairs(newMatched);
                setSelectedLeft(null);
                setWrongPair(null);
                setMisses(0); // Reset misses on correct match

                // Check if all pairs matched
                if (Object.keys(newMatched).length === pairs.length) {
                    setShowResult(true);
                    setTimeout(() => onAnswer(true), 600);
                }
            } else {
                playSound("incorrect"); // Play incorrect sound
                setWrongPair({ left: selectedLeft, right });
                setMisses((c) => { // Increment misses
                    const newCount = c + 1;
                    if (newCount >= 3) { // If 3 or more misses, mark as incorrect
                        setShowResult(true);
                        setTimeout(() => onAnswer(false), 600);
                    }
                    return newCount;
                });
                // Reset wrong after animation
                setTimeout(() => {
                    setWrongPair(null);
                    setSelectedLeft(null);
                }, 600);
            }
        },
        [selectedLeft, matchedPairs, pairs, showResult, answered, onAnswer, playSound] // Added playSound to dependencies
    );

    function getLeftStyle(left: string) {
        if (matchedPairs[left]) return "border-success-500/50 bg-success-500/10 text-success-400 opacity-60";
        if (wrongPair?.left === left) return "border-danger-500 bg-danger-500/15 text-danger-400";
        if (selectedLeft === left) return "border-primary-500 bg-primary-500/15 text-primary-300 ring-2 ring-primary-500/30";
        return "border-primary-100 bg-white text-foreground hover:border-primary-300";
    }

    function getRightStyle(right: string) {
        if (Object.values(matchedPairs).includes(right)) return "border-success-500/50 bg-success-500/10 text-success-400 opacity-60";
        if (wrongPair?.right === right) return "border-danger-500 bg-danger-500/15 text-danger-400";
        if (selectedLeft) return "border-primary-200 bg-white text-foreground hover:border-accent-500/50 hover:bg-accent-50";
        return "border-primary-100 bg-white text-foreground";
    }

    return (
        <div className="flex flex-col gap-5">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
            >
                <p className="text-sm text-surface-500 mb-1">Empareja quechua con español</p>
                <p className="text-xs text-surface-500">
                    {Object.keys(matchedPairs).length}/{pairs.length} emparejados
                </p>
            </motion.div>

            {/* Two columns */}
            <div className="grid grid-cols-2 gap-3">
                {/* Left column (Quechua) */}
                <div className="flex flex-col gap-2.5">
                    {pairs.map((pair, i) => (
                        <motion.button
                            key={pair.left}
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.08 }}
                            whileHover={!matchedPairs[pair.left] && !showResult ? { scale: 1.03 } : {}}
                            whileTap={!matchedPairs[pair.left] && !showResult ? { scale: 0.97 } : {}}
                            onClick={() => handleLeftClick(pair.left)}
                            disabled={!!matchedPairs[pair.left] || showResult || answered}
                            className={`
                px-4 py-3.5 rounded-xl font-medium border-2 text-sm
                transition-all cursor-pointer text-center
                ${getLeftStyle(pair.left)}
              `}
                        >
                            {pair.left}
                            {matchedPairs[pair.left] && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="ml-1.5"
                                >
                                    ✓
                                </motion.span>
                            )}
                        </motion.button>
                    ))}
                </div>

                {/* Right column (Spanish) */}
                <div className="flex flex-col gap-2.5">
                    {shuffledRight.map((right, i) => (
                        <motion.button
                            key={right}
                            initial={{ opacity: 0, x: 15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.08 }}
                            whileHover={
                                selectedLeft && !Object.values(matchedPairs).includes(right) && !showResult
                                    ? { scale: 1.03 }
                                    : {}
                            }
                            whileTap={
                                selectedLeft && !Object.values(matchedPairs).includes(right) && !showResult
                                    ? { scale: 0.97 }
                                    : {}
                            }
                            onClick={() => handleRightClick(right)} // Changed to handleRightClick directly
                            disabled={Object.values(matchedPairs).includes(right) || showResult || answered}
                            className={`
                px-4 py-3.5 rounded-xl font-medium border-2 text-sm
                transition-all cursor-pointer text-center
                ${getRightStyle(right)}
              `}
                        >
                            {right}
                            {Object.values(matchedPairs).includes(right) && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="ml-1.5"
                                >
                                    ✓
                                </motion.span>
                            )}
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Instructions hint */}
            {!selectedLeft && Object.keys(matchedPairs).length === 0 && !showResult && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-xs text-surface-500"
                >
                    Selecciona una palabra en quechua, luego su traducción
                </motion.p>
            )}
        </div>
    );
}
