"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSound } from "@/hooks/useSound";

interface FillBlankProps {
    sentence: string;
    wordBank: string[];
    correctAnswer: string;
    onAnswer: (isCorrect: boolean) => void;
    answered: boolean;
}

export default function FillBlank({
    sentence,
    wordBank,
    correctAnswer,
    onAnswer,
    answered,
}: FillBlankProps) {
    const [selectedWord, setSelectedWord] = useState<string | null>(null);
    const [showResult, setShowResult] = useState(false);
    const playSound = useSound();

    function handleSelect(word: string) {
        if (showResult || answered) return;
        setSelectedWord(selectedWord === word ? null : word);
        playSound('click');
    }

    function handleCheck() {
        if (!selectedWord || showResult) return;
        setShowResult(true);
        const isCorrect = selectedWord === correctAnswer;
        setTimeout(() => onAnswer(isCorrect), 800);
    }

    // Split sentence at the blank
    const parts = sentence.split("___");

    return (
        <div className="flex flex-col gap-6">
            {/* Sentence with blank */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
            >
                <p className="text-sm text-surface-500 mb-3">Completa la oración</p>
                <div className="text-2xl font-bold text-foreground flex items-center justify-center flex-wrap gap-2 leading-relaxed">
                    {parts[0] && <span>{parts[0]}</span>}

                    {/* The Blank / Selected Word */}
                    <div
                        className={`
                min-w-[100px] h-12 mx-2 inline-flex items-center justify-center
                border-2 border-dashed rounded-xl px-4 font-bold text-lg
                ${!selectedWord && !showResult
                                ? "border-surface-300 bg-primary-50"
                                : ""
                            }
                ${showResult && selectedWord === correctAnswer
                                ? "border-primary-500 bg-primary-500/20 text-primary-400 border-solid"
                                : ""
                            }
                ${showResult && selectedWord !== correctAnswer
                                ? "border-danger-500 bg-danger-500/20 text-danger-400 border-solid"
                                : ""
                            }
                ${selectedWord && !showResult
                                ? "border-surface-300 bg-white text-foreground border-solid"
                                : ""
                            }
              `}
                    >
                        <AnimatePresence mode="popLayout">
                            {selectedWord ? (
                                <motion.span
                                    key={selectedWord}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="flex items-center"
                                >
                                    {selectedWord}
                                    {showResult && selectedWord === correctAnswer && (
                                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="ml-2">✅</motion.span>
                                    )}
                                    {showResult && selectedWord !== correctAnswer && (
                                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="ml-2">❌</motion.span>
                                    )}
                                </motion.span>
                            ) : (
                                <motion.span
                                    key="placeholder"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="text-surface-500"
                                >
                                    ___
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </div>

                    {parts[1] && <span>{parts[1]}</span>}
                </div>

                {/* Show correct answer on wrong */}
                {showResult && selectedWord !== correctAnswer && (
                    <motion.p
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 text-sm text-success-400"
                    >
                        Respuesta correcta: <strong>{correctAnswer}</strong>
                    </motion.p>
                )}
            </motion.div>

            {/* Word bank */}
            <div className="flex flex-wrap justify-center gap-3">
                {wordBank.map((word, i) => (
                    <motion.button
                        key={word}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15 + i * 0.08 }}
                        whileHover={!showResult && !answered ? { scale: 1.05, y: -2 } : {}}
                        whileTap={!showResult && !answered ? { scale: 0.95 } : {}}
                        onClick={() => handleSelect(word)}
                        disabled={showResult || answered}
                        className={`
              px-5 py-3 rounded-xl font-medium border-2 transition-all cursor-pointer
              ${selectedWord === word
                                ? "border-primary-500 bg-primary-500/15 text-primary-300 shadow-lg shadow-primary-500/10"
                                : "border-primary-100 bg-white text-foreground hover:border-primary-300"
                            }
              ${showResult || answered ? "cursor-default opacity-60" : ""}
            `}
                    >
                        {word}
                    </motion.button>
                ))}
            </div>

            {/* Check button */}
            <AnimatePresence>
                {selectedWord && !showResult && !answered && (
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
