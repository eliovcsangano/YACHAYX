"use client";

interface SidebarProps {
    xp?: number;
    level?: number;
    streak?: number;
}

export default function Sidebar({ xp = 0, level = 1, streak = 0 }: SidebarProps) {
    const xpForNextLevel = level * 250;
    const progressPercent = Math.min(100, (xp % 250) / 2.5);

    return (
        <div className="flex flex-col gap-4 w-full">
            <div className="card p-4">
                <div className="card-header">
                    <span>📊</span> Tu Progreso
                </div>
                <p className="text-sm text-surface-500 mb-2">
                    Nivel {level} — {level < 5 ? "Aprendiz" : "Maestro"}
                </p>
                <div className="w-full bg-surface-200 rounded-full h-3 mb-1">
                    <div
                        className="bg-accent-500 h-3 rounded-full transition-all"
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
                <p className="text-xs text-surface-400 text-right">{xp} XP</p>
            </div>

            <div className="card p-4">
                <div className="card-header">
                    <span>🔥</span> Racha Actual
                </div>
                <div className="flex flex-col items-center justify-center py-2">
                    <p className="text-4xl font-black text-primary-500">{streak}</p>
                    <p className="text-xs text-surface-400 uppercase tracking-widest font-bold">Días</p>
                </div>
            </div>

            {/* Vocabulario Hoy */}
            <div className="card p-4">
                <div className="card-header">
                    <span>📖</span> Vocabulario Hoy
                </div>
                <div className="flex flex-col gap-2">
                    {[
                        { quechua: "Imaynallan kashanki", spanish: "¿Cómo estás?" },
                        { quechua: "Allillanm kashanim", spanish: "Estoy bien" },
                        { quechua: "Pachamama", spanish: "Madre Tierra" },
                        { quechua: "Rimay", spanish: "Hablar / Idioma" },
                    ].map((word) => (
                        <div
                            key={word.quechua}
                            className="flex items-center justify-between p-2.5 rounded-lg bg-surface-100 hover:bg-primary-50 transition-colors"
                        >
                            <div>
                                <p className="text-sm font-semibold text-primary-700">{word.quechua}</p>
                                <p className="text-xs text-surface-500">{word.spanish}</p>
                            </div>
                            <button className="w-8 h-8 rounded-full bg-primary-400 text-white flex items-center justify-center text-sm hover:bg-primary-500 transition-colors cursor-pointer">
                                🔊
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Logros */}
            <div className="card p-4">
                <div className="card-header">
                    <span>🏅</span> Logros
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    {["🦙", "🔥", "📚", "❄️", "🎵"].map((icon, i) => (
                        <div
                            key={i}
                            className="w-10 h-10 rounded-lg bg-surface-100 flex items-center justify-center text-lg"
                        >
                            {icon}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
