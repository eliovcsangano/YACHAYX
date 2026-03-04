"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import type { Unit, LessonStatus } from "@/lib/types";
import UnitHeader from "./UnitHeader";
import LessonNode from "./LessonNode";

interface PathwayTreeProps {
    units: Unit[];
    userProgress: Record<string, LessonStatus>;
}

export default function PathwayTree({ units, userProgress }: PathwayTreeProps) {
    const router = useRouter();
    const [selectedLesson, setSelectedLesson] = useState<string | null>(null);

    function getLessonStatus(lesson: { id: string; unit_id: string; sort_order: number }, unit: Unit): LessonStatus {
        const progress = userProgress[lesson.id];
        if (progress) return progress;

        if (unit.sort_order === 1 && lesson.sort_order === 1) return "unlocked";

        const prevLesson = unit.lessons.find((l) => l.sort_order === lesson.sort_order - 1);
        if (prevLesson) {
            const prevStatus = userProgress[prevLesson.id];
            if (prevStatus === "completed") return "unlocked";
        }

        if (lesson.sort_order === 1) {
            const prevUnit = units.find((u) => u.sort_order === unit.sort_order - 1);
            if (prevUnit) {
                const lastLessonOfPrevUnit = prevUnit.lessons[prevUnit.lessons.length - 1];
                if (lastLessonOfPrevUnit && userProgress[lastLessonOfPrevUnit.id] === "completed") {
                    return "unlocked";
                }
            }
        }

        return "locked";
    }

    function handleLessonSelect(lessonId: string) {
        setSelectedLesson(lessonId);
    }

    return (
        <div className="flex flex-col gap-8">
            {units.map((unit, unitIndex) => {
                const completedCount = unit.lessons.filter(
                    (l) => userProgress[l.id] === "completed"
                ).length;

                // Mascot images that appear between nodes
                const mascots = ["/mascots/llama.png", "/mascots/condor.png", "/mascots/inca.png"];
                const mascotForUnit = mascots[unitIndex % mascots.length];
                // Show mascot after the 2nd node (index 1)
                const mascotAfterIndex = 1;

                return (
                    <motion.div
                        key={unit.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: unitIndex * 0.15 }}
                        className="flex flex-col"
                    >
                        {/* Unit header banner */}
                        <UnitHeader
                            unit={unit}
                            index={unitIndex}
                            completedCount={completedCount}
                            totalCount={unit.lessons.length}
                        />

                        {/* Zigzag lesson nodes with mascots */}
                        <div className="flex flex-col items-center gap-5 mt-6 pb-4 relative">
                            {unit.lessons.map((lesson, lessonIndex) => {
                                const status = getLessonStatus(lesson, unit);
                                return (
                                    <div key={lesson.id} className="relative w-full flex flex-col items-center">
                                        <LessonNode
                                            title={lesson.title}
                                            description={lesson.description}
                                            status={status}
                                            xpReward={lesson.xp_reward}
                                            unitColor={unit.color_hex}
                                            unitIcon={unit.icon_name}
                                            index={lessonIndex}
                                            totalInUnit={unit.lessons.length}
                                            onSelect={() => handleLessonSelect(lesson.id)}
                                        />

                                        {/* Mascot character — appears after mascotAfterIndex */}
                                        {lessonIndex === mascotAfterIndex && (
                                            <motion.div
                                                initial={{ opacity: 0, x: 50 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.5 + unitIndex * 0.2, type: "spring", stiffness: 100 }}
                                                className="absolute top-1/2 -translate-y-1/2 z-0 mix-blend-multiply pointer-events-none"
                                                style={{ left: "calc(50% + 80px)" }}
                                            >
                                                <motion.img
                                                    src={mascotForUnit}
                                                    alt="Mascota Andina"
                                                    className="w-32 h-32 object-contain"
                                                    animate={{ y: [0, -10, 0] }}
                                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                                />
                                            </motion.div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                );
            })}

            {/* Lesson start modal */}
            <AnimatePresence>
                {selectedLesson && (
                    <LessonStartModal
                        lessonId={selectedLesson}
                        units={units}
                        onClose={() => setSelectedLesson(null)}
                        onStart={() => {
                            router.push(`/lesson/${selectedLesson}`);
                        }}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

// --------- Lesson Start Modal ---------

function LessonStartModal({
    lessonId,
    units,
    onClose,
    onStart,
}: {
    lessonId: string;
    units: Unit[];
    onClose: () => void;
    onStart: () => void;
}) {
    let lessonInfo = null;
    let unitInfo = null;
    for (const unit of units) {
        const lesson = unit.lessons.find((l) => l.id === lessonId);
        if (lesson) {
            lessonInfo = lesson;
            unitInfo = unit;
            break;
        }
    }

    if (!lessonInfo || !unitInfo) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            onClick={onClose}
        >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

            <motion.div
                initial={{ scale: 0.85, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.85, opacity: 0, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-xl border-2 border-primary-200"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 400 }}
                    className="text-5xl mb-4"
                >
                    {unitInfo.icon_name}
                </motion.div>

                <h2 className="text-xl font-bold text-foreground mb-1">
                    {lessonInfo.title}
                </h2>
                <p className="text-sm text-surface-500 mb-1">
                    {unitInfo.title}
                </p>
                <p className="text-xs text-surface-400 mb-6">
                    {lessonInfo.description}
                </p>

                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
                    <span>⭐</span>
                    <span>{lessonInfo.xp_reward} XP</span>
                </div>

                <div className="flex gap-3">
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={onClose}
                        className="flex-1 py-3 rounded-xl font-medium text-surface-500 bg-surface-200 hover:bg-surface-300 transition-colors cursor-pointer"
                    >
                        Volver
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={onStart}
                        className="flex-1 py-3 rounded-xl font-semibold text-white bg-accent-600 hover:bg-accent-700 shadow-lg cursor-pointer transition-colors"
                    >
                        ¡Empezar!
                    </motion.button>
                </div>
            </motion.div>
        </motion.div>
    );
}
