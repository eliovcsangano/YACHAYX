"use client";

import { motion } from "framer-motion";
import PathwayTree from "@/components/pathway/PathwayTree";
import Sidebar from "@/components/learn/Sidebar";
import type { Unit, LessonStatus } from "@/lib/types";

interface LearnClientProps {
    units: Unit[];
    userProgress: Record<string, LessonStatus>;
    isDemo: boolean;
    userData: { xp: number; level: number; streak: number };
}

export default function LearnClient({ units, userProgress, isDemo, userData }: LearnClientProps) {
    return (
        <div className="max-w-6xl mx-auto px-4 py-6">
            {/* Page header */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
            >
                <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground flex items-center gap-2">
                    <span>🏫</span> Camino de aprendizaje
                </h1>
            </motion.div>

            {/* Demo banner */}
            {isDemo && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6"
                >
                    <div className="rounded-xl bg-primary-100 border-2 border-primary-300 px-4 py-3 text-center">
                        <p className="text-xs text-primary-700 font-medium">
                            ✨ <strong>Modo Demo</strong> — Conecta Supabase para guardar tu progreso real
                        </p>
                    </div>
                </motion.div>
            )}

            {/* Two-column layout: Sidebar + Main */}
            <div className="flex gap-6 flex-col-reverse lg:flex-row">
                {/* Sidebar — visible on large screens on the left */}
                <motion.aside
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:w-72 shrink-0"
                >
                    <Sidebar xp={userData.xp} level={userData.level} streak={userData.streak} />
                </motion.aside>

                {/* Main content — Pathway */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex-1"
                >
                    <PathwayTree units={units} userProgress={userProgress} />
                </motion.div>
            </div>

            {/* Bottom spacer */}
            <div className="h-8" />
        </div>
    );
}
