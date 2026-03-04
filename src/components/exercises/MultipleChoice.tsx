"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSound } from "@/hooks/useSound";

interface MultipleChoiceProps {
    prompt: string;
    options: string[];
    hint?: string;
    correctAnswer: string;
    onAnswer: (isCorrect: boolean) => void;
    answered: boolean;
}

export default function MultipleChoice({
    prompt,
    options,
    hint,
    correctAnswer,
    onAnswer,
    answered,
}: MultipleChoiceProps) {
    const [selected, setSelected] = useState<string | null>(null);
    const [showResult, setShowResult] = useState(false);
    const playSound = useSound();

    function handleSelect(option: string) {
        if (answered || showResult) return;
        playSound("click");
        setSelected(option);
    }

    function handleCheck() {
        if (!selected || showResult) return;
        playSound("click");
        setShowResult(true);
        const isCorrect = selected === correctAnswer;
        // Small delay for the animation to play
        setTimeout(() => onAnswer(isCorrect), 800);
    }

    function getOptionStyle(option: string) {
        if (!showResult) {
            return selected === option
                ? "border-primary-500 bg-primary-500/15 ring-2 ring-primary-500/30"
                : "border-primary-100 bg-white text-foreground hover:border-primary-300 hover:bg-surface-800";
        }
        if (option === correctAnswer) {
            return "border-success-500 bg-success-500/15 ring-2 ring-success-500/30";
        }
        if (option === selected && option !== correctAnswer) {
            return "border-danger-500 bg-danger-500/15 ring-2 ring-danger-500/30";
        }
        return "border-surface-700 bg-surface-800/60 opacity-50";
    }

    return (
        <div className="flex flex-col gap-5">
            {/* Prompt */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
            >
                <h2 className="text-2xl font-bold text-foreground mb-3">
                    {prompt}
                </h2>
                {hint && (
                    <p className="text-xs text-surface-500 italic">💡 {hint}</p>
                )}
            </motion.div>

            {/* Options */}
            <div className="grid gap-3">
                {options.map((option, i) => (
                    <motion.button
                        key={option}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.08 }}
                        whileHover={!showResult && !answered ? { scale: 1.02 } : {}}
                        whileTap={!showResult && !answered ? { scale: 0.98 } : {}}
                        onClick={() => handleSelect(option)}
                        disabled={showResult || answered}
                        className={`
              w-full px-5 py-4 rounded-2xl text-left font-medium
              border-2 transition-all cursor-pointer
              ${getOptionStyle(option)}
              ${showResult || answered ? "cursor-default" : ""}
            `}
                    >
                        <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-surface-200 flex items-center justify-center text-sm font-bold text-surface-600 flex-shrink-0">
                                {String.fromCharCode(65 + i)}
                            </span>
                            <span className="text-lg font-bold text-foreground leading-tight">{option}</span>

                            {/* Result icons */}
                            {showResult && option === correctAnswer && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="ml-auto text-lg"
                                >
                                    ✅
                                </motion.span>
                            )}
                            {showResult && option === selected && option !== correctAnswer && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="ml-auto text-lg"
                                >
                                    ❌
                                </motion.span>
                            )}
                        </div>
                    </motion.button>
                ))}
            </div>

            {/* Check button */}
            <AnimatePresence>
                {selected && !showResult && !answered && (
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleCheck}
                        className="w-full py-3.5 rounded-xl font-semibold text-white animated-gradient shadow-lg shadow-primary-500/20 cursor-pointer"
                    >
                        Comprobar
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
}
