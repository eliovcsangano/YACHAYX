"use client";

import { motion } from "framer-motion";
import type { LessonStatus } from "@/lib/types";

interface LessonNodeProps {
    title: string;
    description: string;
    status: LessonStatus;
    xpReward: number;
    unitColor: string;
    unitIcon: string;
    index: number;
    totalInUnit: number;
    onSelect: () => void;
}

export default function LessonNode({
    title,
    status,
    unitColor,
    index,
    onSelect,
}: LessonNodeProps) {
    const isActive = status === "unlocked" || status === "in_progress";
    const isCompleted = status === "completed";
    const isLocked = status === "locked";

    // Zigzag positioning: pronounced snake pattern
    const positions = [0, -70, -100, -70, 0, 70, 100, 70];
    const offset = positions[index % positions.length];

    // Node size
    const size = isActive ? 80 : 68;

    // Colors
    const bgColor = isCompleted
        ? "#22c55e"
        : isActive
            ? unitColor
            : "#9ca3af";

    const borderColor = isCompleted
        ? "#16a34a"
        : isActive
            ? unitColor
            : "#6b7280";

    return (
        <div
            className="flex flex-col items-center"
            style={{ transform: `translateX(${offset}px)` }}
        >
            {/* "EMPEZAR" label for active lesson */}
            {isActive && (
                <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-2 px-4 py-1.5 rounded-xl border-2 font-extrabold text-xs uppercase tracking-wider"
                    style={{
                        borderColor: unitColor,
                        color: unitColor,
                        backgroundColor: "white",
                    }}
                >
                    Empezar
                </motion.div>
            )}

            {/* The circular node */}
            <motion.button
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    delay: 0.05 + index * 0.06,
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                }}
                whileHover={!isLocked ? { scale: 1.12, y: -4 } : {}}
                whileTap={!isLocked ? { scale: 0.93 } : {}}
                onClick={() => !isLocked && onSelect()}
                disabled={isLocked}
                className="relative flex items-center justify-center rounded-full transition-all cursor-pointer disabled:cursor-not-allowed"
                style={{
                    width: size,
                    height: size,
                    backgroundColor: bgColor,
                    border: `4px solid ${borderColor}`,
                    boxShadow: isActive
                        ? `0 6px 20px ${unitColor}40, 0 0 0 6px ${unitColor}15`
                        : isCompleted
                            ? "0 4px 12px rgba(34,197,94,0.3), 0 0 0 5px rgba(34,197,94,0.1)"
                            : "0 3px 8px rgba(0,0,0,0.15)",
                    opacity: isLocked ? 0.55 : 1,
                }}
            >
                {/* Progress ring for active */}
                {isActive && (
                    <motion.div
                        className="absolute inset-[-8px] rounded-full border-[3px]"
                        style={{ borderColor: `${unitColor}40` }}
                        animate={{
                            scale: [1, 1.08, 1],
                            opacity: [0.6, 0.2, 0.6],
                        }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                )}

                {/* Icon inside the circle */}
                <span className="text-white text-2xl select-none drop-shadow-sm">
                    {isCompleted ? "★" : isActive ? "★" : isLocked ? "★" : "★"}
                </span>

                {/* Completion checkmark overlay */}
                {isCompleted && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-green-500">
                        <span className="text-green-500 text-sm font-bold">✓</span>
                    </div>
                )}
            </motion.button>

            {/* Title below node */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 + index * 0.06 }}
                className={`mt-2 text-xs font-semibold text-center max-w-[100px] leading-tight ${isLocked ? "text-gray-400" : "text-foreground"
                    }`}
            >
                {title}
            </motion.p>
        </div>
    );
}
