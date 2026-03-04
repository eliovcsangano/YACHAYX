"use client";

import { motion } from "framer-motion";

type LeagueTier = "bronze" | "silver" | "gold" | "diamond";

interface LeaderboardEntry {
    user_id: string;
    username: string;
    display_name: string;
    avatar_url: string;
    weekly_xp: number;
    rank_position: number;
}

interface LeaderboardClientProps {
    entries: LeaderboardEntry[];
    currentUserId: string | null;
    currentTier: LeagueTier;
    isDemo: boolean;
}

const leagueInfo: Record<LeagueTier, { name: string; color: string; icon: string }> = {
    bronze: { name: "Liga de Bronce", color: "text-amber-700", icon: "🛡️" },
    silver: { name: "Liga de Plata", color: "text-surface-500", icon: "⚔️" },
    gold: { name: "Liga de Oro", color: "text-amber-500", icon: "👑" },
    diamond: { name: "Liga de Diamante", color: "text-cyan-600", icon: "💎" },
};

export default function LeaderboardClient({
    entries,
    currentUserId,
    currentTier,
    isDemo,
}: LeaderboardClientProps) {
    const currentLeague = leagueInfo[currentTier];

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
                    className="text-6xl mb-4"
                >
                    {currentLeague.icon}
                </motion.div>
                <h1 className={`text-3xl font-bold mb-2 ${currentLeague.color}`}>
                    {currentLeague.name}
                </h1>
                <p className="text-surface-400 text-sm">
                    Los mejores estudiantes de la semana
                </p>
                {isDemo && (
                    <div className="mt-4 inline-block px-3 py-1 rounded-full bg-surface-800 text-xs text-primary-400 font-medium">
                        ✨ Modo Demo: Mostrando datos de prueba
                    </div>
                )}
            </motion.div>

            {/* Leaderboard List */}
            <div className="glass rounded-3xl overflow-hidden shadow-xl border border-surface-700/50">
                <div className="bg-surface-800/80 px-6 py-4 flex items-center text-xs font-semibold text-surface-500 uppercase tracking-wider border-b border-surface-700">
                    <div className="w-12 text-center">Pos</div>
                    <div className="flex-1">Estudiante</div>
                    <div className="w-20 text-right">XP</div>
                </div>

                <div className="divide-y divide-surface-800/50 relative">
                    {entries.length === 0 ? (
                        <div className="p-8 text-center text-surface-500">
                            Aún no hay nadie en esta liga esta semana. ¡Sé el primero!
                        </div>
                    ) : (
                        entries.map((entry, index) => {
                            const isCurrentUser = entry.user_id === currentUserId;

                            // Top 3 get special colors
                            const rankColor =
                                index === 0
                                    ? "text-amber-500 font-bold text-xl"
                                    : index === 1
                                        ? "text-surface-500 font-bold text-lg"
                                        : index === 2
                                            ? "text-primary-700 font-bold text-lg"
                                            : "text-surface-600";

                            return (
                                <motion.div
                                    key={entry.user_id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className={`flex items-center px-6 py-4 transition-colors ${isCurrentUser ? "bg-primary-500/10" : "hover:bg-surface-800/30"
                                        }`}
                                >
                                    {/* Rank Position */}
                                    <div className={`w-12 text-center font-medium ${rankColor}`}>
                                        {entry.rank_position}
                                    </div>

                                    {/* User Info */}
                                    <div className="flex-1 flex items-center gap-4">
                                        <div className="relative">
                                            <div className={`w-10 h-10 rounded-full overflow-hidden border-2 ${isCurrentUser ? "border-primary-500" : "border-surface-700"
                                                }`}>
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={
                                                        entry.avatar_url ||
                                                        `https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=${entry.username}`
                                                    }
                                                    alt={entry.display_name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            {/* Crown for #1 */}
                                            {index === 0 && (
                                                <div className="absolute -top-3 -right-2 text-lg">👑</div>
                                            )}
                                        </div>
                                        <div>
                                            <p className={`font-semibold ${isCurrentUser ? "text-primary-600" : "text-primary-900"}`}>
                                                {entry.display_name}
                                                {isCurrentUser && " (Tú)"}
                                            </p>
                                            <p className="text-xs text-surface-500">@{entry.username}</p>
                                        </div>
                                    </div>

                                    {/* XP */}
                                    <div className={`w-20 text-right font-bold ${isCurrentUser ? "text-primary-600" : "text-primary-500"}`}>
                                        {entry.weekly_xp.toLocaleString()} XP
                                    </div>
                                </motion.div>
                            );
                        })
                    )}
                </div>
            </div>

            {/* Tiers Context Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 flex justify-center gap-2"
            >
                {(Object.keys(leagueInfo) as LeagueTier[]).map((tier) => (
                    <div
                        key={tier}
                        className={`w-12 h-1 rounded-full ${tier === currentTier ? 'bg-primary-500' : 'bg-surface-800'
                            }`}
                    />
                ))}
            </motion.div>
        </div>
    );
}
