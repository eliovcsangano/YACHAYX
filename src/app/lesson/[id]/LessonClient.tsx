"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useLessonStore, type Exercise } from "@/store/lessonStore";
import MultipleChoice from "@/components/exercises/MultipleChoice";
import FillBlank from "@/components/exercises/FillBlank";
import Matching from "@/components/exercises/Matching";
import { submitLessonResult } from "./actions";
import { useSound } from "@/hooks/useSound";

interface LessonClientProps {
    lessonId: string;
    lessonTitle: string;
    xpReward: number;
    exercises: Exercise[];
    isDemo: boolean;
}

export default function LessonClient({
    lessonId,
    lessonTitle,
    xpReward,
    exercises,
    isDemo,
}: LessonClientProps) {
    const router = useRouter();
    const store = useLessonStore();
    const playSound = useSound();
    const [showFeedback, setShowFeedback] = useState<"correct" | "incorrect" | null>(null);

    // Initialize lesson on mount
    useEffect(() => {
        store.startLesson(lessonId, lessonTitle, xpReward, exercises);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [lessonId]);

    const currentExercise = store.exercises[store.currentIndex];
    const progress =
        store.exercises.length > 0
            ? (Object.keys(store.answers).length / store.exercises.length) * 100
            : 0;

    const handleAnswer = useCallback(
        (isCorrect: boolean) => {
            setShowFeedback(isCorrect ? "correct" : "incorrect");
            playSound(isCorrect ? "correct" : "incorrect");
            store.submitAnswer(isCorrect);

            // Auto-advance after delay
            setTimeout(() => {
                setShowFeedback(null);
                if (!store.isComplete) {
                    store.nextExercise();
                }
            }, 1200);
        },
        [store, playSound]
    );

    const handleExit = useCallback(() => {
        store.resetLesson();
        router.refresh();
        router.push("/learn");
    }, [store, router]);

    // Show results screen
    if (store.isComplete) {
        return <LessonResults store={store} onExit={handleExit} isDemo={isDemo} lessonId={lessonId} />;
    }

    if (!currentExercise) return null;

    const hasAnswered = store.answers[store.currentIndex] !== undefined;

    return (
        <div className="min-h-dvh flex flex-col bg-primary-50">
            {/* Top bar */}
            <div className="sticky top-0 z-40 bg-white shadow-sm border-b border-primary-100">
                <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-4">
                    {/* Close button */}
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleExit}
                        className="text-surface-500 hover:text-foreground transition-colors cursor-pointer text-xl"
                    >
                        ✕
                    </motion.button>

                    {/* Progress bar */}
                    <div className="flex-1 h-3 rounded-full bg-primary-100 overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="h-full rounded-full animated-gradient"
                        />
                    </div>

                    {/* Hearts */}
                    <div className="flex items-center gap-1">
                        {Array.from({ length: store.maxHearts }).map((_, i) => (
                            <motion.span
                                key={i}
                                initial={{ scale: 1 }}
                                animate={{
                                    scale: i < store.hearts ? 1 : 0.8,
                                    opacity: i < store.hearts ? 1 : 0.3,
                                }}
                                className="text-lg"
                            >
                                {i < store.hearts ? "❤️" : "🖤"}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Exercise area */}
            <div className="flex-1 flex items-center justify-center px-4 py-8">
                <div className="w-full max-w-lg">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={store.currentIndex}
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -40 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Exercise type badge */}
                            <div className="text-center mb-6">
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-white text-surface-500 border-2 border-primary-100">
                                    {currentExercise.type === "multiple_choice" && "📋 Selección múltiple"}
                                    {currentExercise.type === "fill_blank" && "✏️ Completar"}
                                    {currentExercise.type === "matching" && "🔗 Emparejar"}
                                </span>
                            </div>

                            {/* Render exercise by type */}
                            {currentExercise.type === "multiple_choice" && (
                                <MultipleChoice
                                    prompt={currentExercise.question_data.prompt as string}
                                    options={currentExercise.question_data.options as string[]}
                                    hint={currentExercise.question_data.hint as string | undefined}
                                    correctAnswer={currentExercise.answer_data.correct as string}
                                    onAnswer={handleAnswer}
                                    answered={hasAnswered}
                                />
                            )}

                            {currentExercise.type === "fill_blank" && (
                                <FillBlank
                                    sentence={currentExercise.question_data.sentence as string}
                                    wordBank={currentExercise.question_data.word_bank as string[]}
                                    correctAnswer={currentExercise.answer_data.correct as string}
                                    onAnswer={handleAnswer}
                                    answered={hasAnswered}
                                />
                            )}

                            {currentExercise.type === "matching" && (
                                <Matching
                                    pairs={
                                        currentExercise.question_data.pairs as Array<{
                                            left: string;
                                            right: string;
                                        }>
                                    }
                                    onAnswer={handleAnswer}
                                    answered={hasAnswered}
                                />
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Feedback banner */}
            <AnimatePresence>
                {showFeedback && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        className={`fixed bottom-0 left-0 right-0 p-5 text-center font-bold text-lg ${showFeedback === "correct"
                            ? "bg-success-500/20 text-success-400 border-t border-success-500/30"
                            : "bg-danger-500/20 text-danger-400 border-t border-danger-500/30"
                            }`}
                    >
                        {showFeedback === "correct" ? "🎉 ¡Correcto!" : "💔 Incorrecto"}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ================ Results Screen ================

function LessonResults({
    store,
    onExit,
    isDemo,
    lessonId,
}: {
    store: ReturnType<typeof useLessonStore.getState>;
    onExit: () => void;
    isDemo: boolean;
    lessonId: string;
}) {
    const [isSubmitting, setIsSubmitting] = useState(true);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const xpEarned = Math.round((store.xpReward * store.score) / 100);
    const correctCount = Object.values(store.answers).filter(Boolean).length;
    const totalCount = store.exercises.length;
    const passed = store.score >= 60 && store.hearts > 0;
    const playSound = useSound();

    useEffect(() => {
        // Play success sound when arriving at the results screen if passed
        if (passed) {
            playSound("success");
        }
    }, [passed, playSound]);

    useEffect(() => {
        async function saveResult() {
            if (isDemo || !passed) {
                setIsSubmitting(false);
                return;
            }
            const res = await submitLessonResult(lessonId, store.score, xpEarned);
            if (!res.success && !res.isDemo) {
                setSubmitError(res.error || "Failed to save progress");
            }
            setIsSubmitting(false);
        }
        saveResult();
    }, [isDemo, passed, lessonId, store.score, xpEarned]);

    return (
        <div className="min-h-dvh flex items-center justify-center px-4 relative overflow-hidden">
            {/* Confetti-like particles */}
            {passed && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{
                                x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 400),
                                y: -20,
                                rotate: 0,
                                opacity: 1,
                            }}
                            animate={{
                                y: (typeof window !== "undefined" ? window.innerHeight : 800) + 20,
                                rotate: 360 * (Math.random() > 0.5 ? 1 : -1),
                                opacity: 0,
                            }}
                            transition={{
                                duration: 2 + Math.random() * 2,
                                delay: Math.random() * 0.8,
                                ease: "easeIn",
                            }}
                            className="absolute w-3 h-3 rounded-sm"
                            style={{
                                background: [
                                    "#f97316",
                                    "#d946ef",
                                    "#22c55e",
                                    "#f59e0b",
                                    "#8b5cf6",
                                    "#ec4899",
                                ][i % 6],
                            }}
                        />
                    ))}
                </div>
            )}

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="relative z-10 bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-xl border-2 border-primary-100"
            >
                {/* Status emoji */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
                    className="text-6xl mb-4"
                >
                    {passed ? "🎉" : store.hearts <= 0 ? "💔" : "😔"}
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-2xl font-bold text-foreground mb-1"
                >
                    {passed ? "¡Lección Completada!" : store.hearts <= 0 ? "Sin Corazones" : "Sigue Practicando"}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-surface-400 text-sm mb-6"
                >
                    {store.lessonTitle}
                </motion.p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-primary-50 rounded-xl p-3 border border-primary-100"
                    >
                        <p className="text-2xl font-bold text-primary-400">{xpEarned}</p>
                        <p className="text-[10px] text-surface-400">XP Ganada</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="bg-primary-50 rounded-xl p-3 border border-primary-100"
                    >
                        <p className="text-2xl font-bold text-success-400">
                            {correctCount}/{totalCount}
                        </p>
                        <p className="text-[10px] text-surface-400">Correctas</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="bg-primary-50 rounded-xl p-3 border border-primary-100"
                    >
                        <p className="text-2xl font-bold text-accent-400">{store.score}%</p>
                        <p className="text-[10px] text-surface-400">Puntuación</p>
                    </motion.div>
                </div>

                {/* Score bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mb-6"
                >
                    <div className="h-3 rounded-full bg-primary-100 overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${store.score}%` }}
                            transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                            className={`h-full rounded-full ${passed
                                ? "bg-gradient-to-r from-success-500 to-success-400"
                                : "bg-gradient-to-r from-danger-500 to-danger-400"
                                }`}
                        />
                    </div>
                    <p className="text-[10px] text-surface-500 mt-1">
                        {store.score >= 80 ? "¡Excelente!" : store.score >= 60 ? "¡Bien hecho!" : "Necesitas más práctica"}
                    </p>
                </motion.div>

                {isDemo && (
                    <p className="text-xs text-accent-400/60 mb-4">
                        ✨ Modo Demo — el progreso no se guarda
                    </p>
                )}

                {/* Action buttons */}
                <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onExit}
                    disabled={isSubmitting}
                    className={`w-full py-3.5 rounded-xl font-semibold text-white animated-gradient shadow-lg shadow-primary-500/20 transition-all ${isSubmitting ? "opacity-70 cursor-wait" : "cursor-pointer"
                        }`}
                >
                    {isSubmitting ? "Guardando..." : "Continuar"}
                </motion.button>

                {submitError && (
                    <p className="text-xs text-danger-400 mt-3">{submitError}</p>
                )}
            </motion.div>
        </div>
    );
}
