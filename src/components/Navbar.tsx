"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { href: "/learn", label: "Aprender", icon: "📚" },
    { href: "/quests", label: "Misiones", icon: "🎯" },
    { href: "/leaderboard", label: "Ligas", icon: "🏆" },
    { href: "/profile", label: "Perfil", icon: "👤" },
];

interface NavbarProps {
    xp?: number;
    streak?: number;
    avatarUrl?: string | null;
}

export default function Navbar({ xp = 0, streak = 0, avatarUrl }: NavbarProps) {
    const pathname = usePathname();

    return (
        <nav className="sticky top-0 z-50">
            {/* Main navbar - warm amber */}
            <div className="bg-primary-400 shadow-md">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="flex items-center justify-between h-14">
                        {/* Brand */}
                        <Link href="/learn" className="flex items-center gap-2">
                            <img src="/logo.png" alt="YACHAYX Logo" className="w-10 h-10 object-contain" />
                            <span className="text-2xl font-extrabold text-white tracking-tight">
                                YACHAYX
                            </span>
                        </Link>

                        {/* Stats */}
                        <div className="hidden sm:flex items-center gap-3">
                            <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1.5 border border-white/10">
                                <span className="text-sm">🔥</span>
                                <span className="text-sm font-bold text-white">{streak} días</span>
                            </div>
                            <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1.5 border border-white/10">
                                <span className="text-sm">⚡</span>
                                <span className="text-sm font-bold text-white">{xp} XP</span>
                            </div>
                            <div className="flex items-center gap-2 ml-2">
                                <div className="w-8 h-8 rounded-full border-2 border-white/30 overflow-hidden bg-white/50 shadow-inner">
                                    <img
                                        src={avatarUrl || "/mascots/llama.png"}
                                        alt="Perfil"
                                        className="w-full h-full object-cover mix-blend-multiply"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Desktop nav links */}
                        <div className="hidden sm:flex items-center gap-1">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link key={item.href} href={item.href}>
                                        <div
                                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${isActive
                                                ? "bg-white/30 text-white font-bold"
                                                : "text-white/80 hover:bg-white/15 hover:text-white"
                                                }`}
                                        >
                                            <span className="text-base">{item.icon}</span>
                                            <span className="text-sm font-medium">{item.label}</span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Rainbow bar */}
            <div className="rainbow-bar" />

            {/* Mobile bottom nav */}
            <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white border-t-2 border-primary-200 shadow-[0_-2px_10px_rgba(0,0,0,0.08)]">
                <div className="flex items-center justify-around h-14">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link key={item.href} href={item.href}>
                                <div
                                    className={`flex flex-col items-center gap-0.5 px-4 py-1.5 cursor-pointer transition-colors ${isActive
                                        ? "text-primary-600"
                                        : "text-surface-500 hover:text-primary-500"
                                        }`}
                                >
                                    <span className="text-xl">{item.icon}</span>
                                    <span className="text-[10px] font-semibold">{item.label}</span>
                                    {isActive && (
                                        <div className="absolute bottom-0 w-8 h-0.5 bg-primary-500 rounded-full" />
                                    )}
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
