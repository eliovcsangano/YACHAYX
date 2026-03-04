"use client";

import { motion } from "framer-motion";
import { QuestsProgress } from "./actions";

interface QuestsClientProps {
    progress: QuestsProgress;
}

const quests = [
    {
        id: "q1",
        title: "Gana 50 XP hoy",
        goal: 50,
        type: "xp", // usa progress.xpToday
        icon: "⚡",
        reward: "+10 💎",
        color: "primary"
    },
    {
        id: "q2",
        title: "Completa 3 lecciones",
        goal: 3,
        type: "lessons", // usa progress.lessonsToday
        icon: "📚",
        reward: "+15 💎",
        color: "accent"
    },
    {
        id: "q3",
        title: "1 Lección Perfecta",
        goal: 1,
        type: "perfect", // usa progress.perfectLessonsToday
        icon: "🏆",
        reward: "+20 💎",
        color: "primary"
    }
];

export default function QuestsClient({ progress }: QuestsClientProps) {
    const getValueForQuest = (type: string) => {
        switch (type) {
            case "xp": return progress.xpToday;
            case "lessons": return progress.lessonsToday;
            case "perfect": return progress.perfectLessonsToday;
            default: return 0;
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-10"
            >
                <div className="text-5xl mb-4">🎯</div>
                <h1 className="text-3xl font-extrabold text-primary-900 mb-2">Misiones Diarias</h1>
                <p className="text-surface-600 font-medium">¡Completa estos desafíos para ganar más gemas y recompensas!</p>
            </motion.div>

            <div className="space-y-4">
                {quests.map((quest, index) => {
                    const currentValue = getValueForQuest(quest.type);
                    const isCompleted = currentValue >= quest.goal;
                    const completionPercentage = Math.min((currentValue / quest.goal) * 100, 100);

                    return (
                        <motion.div
                            key={quest.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.15 }}
                            className={`glass rounded-2xl p-5 border-2 ${isCompleted
                                ? "border-green-400 bg-green-50/50"
                                : "border-transparent hover:border-surface-200"
                                } transition-colors flex items-center gap-5`}
                        >
                            <div className="text-4xl w-14 h-14 flex items-center justify-center bg-white rounded-xl shadow-sm">
                                {isCompleted ? "✅" : quest.icon}
                            </div>

                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className={`font-bold text-lg ${isCompleted ? "text-green-600" : "text-primary-900"}`}>
                                        {quest.title}
                                    </h3>
                                    <span className="font-extrabold text-accent-500 bg-surface-100 px-3 py-1 rounded-full text-sm">
                                        {quest.reward}
                                    </span>
                                </div>

                                {/* Progress bar */}
                                <div className="h-4 rounded-full bg-surface-200/50 overflow-hidden shadow-inner p-0.5 mt-2">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${completionPercentage}%` }}
                                        transition={{ delay: 0.5 + index * 0.2, duration: 1, ease: "easeOut" }}
                                        className={`h-full rounded-full ${isCompleted
                                            ? "bg-green-500"
                                            : quest.color === "primary" ? "bg-primary-400" : "bg-accent-400"
                                            }`}
                                    />
                                </div>

                                <p className="text-sm font-bold text-surface-500 mt-2 text-right">
                                    {Math.min(currentValue, quest.goal)} / {quest.goal}
                                </p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-12 text-center"
            >
                <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-2xl shadow-sm border border-surface-200">
                    <span className="text-2xl">⏳</span>
                    <span className="font-semibold text-surface-500">Las misiones se reinician a la medianoche</span>
                </div>
            </motion.div>
        </div>
    );
}
