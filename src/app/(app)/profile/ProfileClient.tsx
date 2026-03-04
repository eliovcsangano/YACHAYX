"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { signOut, deleteAccount } from "@/app/auth/actions";
import { updateProfile } from "./actions";

interface ProfileProps {
    profile: {
        id: string;
        username: string;
        display_name: string;
        avatar_url: string;
        total_xp: number;
        current_level: number;
        created_at: string;
    } | null;
    streak: {
        current_streak: number;
        longest_streak: number;
        last_activity_date: string | null;
    } | null;
    completedLessons: number;
    email: string;
}

const statCards = [
    { key: "xp", label: "XP Total", icon: "⭐", color: "primary" },
    { key: "level", label: "Nivel", icon: "📈", color: "accent" },
    { key: "streak", label: "Racha Actual", icon: "🔥", color: "primary" },
    { key: "lessons", label: "Lecciones", icon: "✅", color: "accent" },
];

const availableAvatars = [
    "/mascots/llama.png",
    "/mascots/condor.png",
    "/mascots/inca.png",
    "/mascots/avatar_alpaca.png",
    "/mascots/avatar_puma.png",
    "/mascots/avatar_sun.png",
    "https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=default" // default fallback
];

export default function ProfileClient({
    profile,
    streak,
    completedLessons,
    email,
}: ProfileProps) {
    const router = useRouter();
    const stats = {
        xp: profile?.total_xp ?? 0,
        level: profile?.current_level ?? 1,
        streak: streak?.current_streak ?? 0,
        lessons: completedLessons,
    };

    const currentLevel = profile?.current_level ?? 1;
    const xpForCurrentLevel = (currentLevel - 1) * 100;
    const xpForNextLevel = currentLevel * 100;
    const xpProgress = profile
        ? ((profile.total_xp - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100
        : 0;

    // Edit State
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(profile?.display_name ?? "");
    const [editAvatar, setEditAvatar] = useState(profile?.avatar_url ?? availableAvatars[0]);
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    // Sync state when props change (after router.refresh)
    useEffect(() => {
        if (profile) {
            setEditName(profile.display_name);
            setEditAvatar(profile.avatar_url);
        }
    }, [profile]);

    const handleSaveProfile = async () => {
        if (!editName.trim()) {
            setErrorMsg("El nombre no puede estar vacío");
            return;
        }

        setIsSaving(true);
        setErrorMsg("");
        setShowSuccess(false);

        const result = await updateProfile(editName, editAvatar);

        if (result.error) {
            setErrorMsg(result.error);
        } else {
            setShowSuccess(true);
            router.refresh();
            // Wait a little so they see the success message
            setTimeout(() => {
                setIsEditing(false);
                setShowSuccess(false);
            }, 1500);
        }

        setIsSaving(false);
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            {/* Profile header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-3xl p-8 text-center mb-6 relative overflow-hidden"
            >
                {!isEditing && (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="absolute top-4 right-4 text-surface-400 hover:text-primary-500 transition-colors p-2 bg-white/50 rounded-full"
                        title="Editar Perfil"
                    >
                        ✏️
                    </button>
                )}

                <AnimatePresence mode="wait">
                    {!isEditing ? (
                        <motion.div
                            key="view"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            {/* Avatar */}
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                                className="relative inline-block mb-4"
                            >
                                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary-500 shadow-lg shadow-primary-500/30 bg-white">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={profile?.avatar_url || availableAvatars[6]}
                                        alt="Avatar"
                                        className="w-full h-full object-cover mix-blend-multiply"
                                    />
                                </div>
                                {/* Level badge */}
                                <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center text-xs font-bold text-white shadow-lg border-2 border-white">
                                    {currentLevel}
                                </div>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="text-3xl font-extrabold text-primary-900"
                            >
                                {profile?.display_name ?? "Usuario"}
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.3 }}
                                className="text-surface-600 font-medium text-sm mt-1"
                            >
                                @{profile?.username ?? "usuario"} · {email}
                            </motion.p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="edit"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-left"
                        >
                            <h2 className="text-xl font-bold text-primary-900 mb-4">Editar Perfil</h2>

                            {/* Avatar Selection */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-surface-500 mb-3">Elige tu Avatar Andino</label>
                                <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
                                    {availableAvatars.map((avatar, idx) => (
                                        <div
                                            key={idx}
                                            onClick={() => setEditAvatar(avatar)}
                                            className={`aspect-square rounded-2xl cursor-pointer p-2 flex items-center justify-center bg-white transition-all ${editAvatar === avatar
                                                ? "border-4 border-primary-500 shadow-md shadow-primary-500/40 scale-105"
                                                : "border-2 border-transparent hover:border-surface-300 opacity-60 hover:opacity-100"
                                                }`}
                                        >
                                            <img src={avatar} alt={`Avatar option ${idx}`} className="w-full h-full object-contain mix-blend-multiply" />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Name Input */}
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-surface-500 mb-2">Nombre para mostrar</label>
                                <input
                                    type="text"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="w-full p-3 rounded-xl border-2 border-surface-300 focus:border-primary-400 focus:outline-none bg-white text-primary-900 font-bold transition-colors"
                                    placeholder="Tu nombre divertido"
                                />
                                {errorMsg && <p className="text-red-500 text-sm mt-2">{errorMsg}</p>}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 justify-end items-center">
                                {showSuccess && (
                                    <motion.span
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="text-accent-600 font-bold text-sm mr-2"
                                    >
                                        ✅ ¡Guardado con éxito!
                                    </motion.span>
                                )}
                                <button
                                    onClick={() => {
                                        setIsEditing(false);
                                        setEditName(profile?.display_name ?? "");
                                        setEditAvatar(profile?.avatar_url ?? availableAvatars[0]);
                                        setErrorMsg("");
                                    }}
                                    className="px-5 py-2 rounded-xl text-surface-500 font-semibold hover:bg-surface-200 transition-colors"
                                    disabled={isSaving}
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleSaveProfile}
                                    disabled={isSaving || showSuccess}
                                    className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-xl font-bold shadow-md transition-colors disabled:opacity-50"
                                >
                                    {isSaving ? "Guardando..." : showSuccess ? "Listo" : "Guardar Cambios"}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* XP Progress bar */}
                {!isEditing && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="mt-6 max-w-xs mx-auto pt-6 border-t border-surface-200/50"
                    >
                        <div className="flex justify-between text-xs text-surface-400 mb-1.5 font-semibold">
                            <span>Nivel {currentLevel}</span>
                            <span>Nivel {currentLevel + 1}</span>
                        </div>
                        <div className="h-4 rounded-full bg-surface-200/50 overflow-hidden shadow-inner p-0.5">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${Math.min(xpProgress, 100)}%` }}
                                transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
                                className="h-full rounded-full animated-gradient"
                            />
                        </div>
                        <p className="text-xs text-surface-500 mt-2 font-medium">
                            {profile?.total_xp ?? 0} / {xpForNextLevel} XP
                        </p>
                    </motion.div>
                )}
            </motion.div>

            {/* Stat cards */}
            {!isEditing && (
                <div className="grid grid-cols-2 gap-4 mb-6">
                    {statCards.map((card, i) => (
                        <motion.div
                            key={card.key}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                            className={`bg-white rounded-2xl p-5 text-center shadow-sm border-2 ${card.key === "streak" && (streak?.current_streak ?? 0) > 0
                                ? "border-primary-400"
                                : "border-transparent hover:border-surface-200"
                                } transition-colors`}
                        >
                            <span
                                className={`text-4xl ${card.key === "streak" && (streak?.current_streak ?? 0) > 0
                                    ? "fire-pulse inline-block"
                                    : ""
                                    }`}
                            >
                                {card.icon}
                            </span>
                            <p className="text-3xl font-black text-primary-900 mt-3">
                                {stats[card.key as keyof typeof stats]}
                            </p>
                            <p className="text-sm font-bold text-surface-500 mt-1 uppercase tracking-wider">{card.label}</p>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Streak detail */}
            {!isEditing && streak && (
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="bg-white rounded-2xl p-6 mb-8 shadow-sm border-2 border-transparent"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl fire-pulse inline-block">🔥</span>
                        <h2 className="text-xl font-bold text-primary-900">Resumen de Racha</h2>
                    </div>
                    <div className="flex justify-between items-center bg-surface-100 p-5 rounded-xl border border-surface-200">
                        <div>
                            <p className="text-sm font-bold text-surface-500 mb-1">Racha actual</p>
                            <p className="text-3xl font-black text-primary-600">
                                {streak.current_streak} días
                            </p>
                        </div>
                        <div className="w-px h-12 bg-surface-300"></div>
                        <div className="text-right">
                            <p className="text-sm font-bold text-surface-500 mb-1">Récord personal</p>
                            <p className="text-3xl font-black text-accent-600">
                                {streak.longest_streak} días
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Account Actions */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="text-center flex flex-col items-center gap-4 mt-8"
            >
                <form action={signOut}>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="px-8 py-3 rounded-2xl text-sm font-bold text-danger-500 border-2 border-danger-500/20 hover:bg-danger-50 hover:border-danger-500/40 cursor-pointer transition-all uppercase tracking-wider w-[240px]"
                    >
                        Cerrar Sesión
                    </motion.button>
                </form>

                <form action={deleteAccount}>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        onClick={(e) => {
                            if (!window.confirm("⚠️ ADVERTENCIA: ¿Estás seguro de que quieres eliminar tu cuenta?\n\nEsta acción es irreversible y perderás todo tu progreso, gemas, rachas y XP en YACHAYX.")) {
                                e.preventDefault();
                            }
                        }}
                        className="px-8 py-3 rounded-2xl text-sm font-bold text-white bg-danger-500 hover:bg-danger-600 shadow border-b-4 border-danger-700 active:border-b-0 active:translate-y-1 cursor-pointer transition-all uppercase tracking-wider w-[240px]"
                    >
                        Eliminar Cuenta
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
}
