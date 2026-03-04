"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { signIn } from "@/app/auth/actions";

export default function LoginPage() {
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(formData: FormData) {
        setLoading(true);
        setError(null);
        const result = await signIn(formData);
        if (result?.error) {
            setError(result.error);
            setLoading(false);
        }
    }

    return (
        <div className="min-h-dvh flex items-center justify-center px-4 bg-primary-50">
            {/* Background subtle */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/3 w-80 h-80 rounded-full bg-primary-200/40 blur-[120px]" />
                <div className="absolute bottom-0 right-1/3 w-96 h-96 rounded-full bg-accent-200/30 blur-[140px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative z-10 w-full max-w-md"
            >
                {/* Header */}
                <div className="text-center mb-8">
                    <Link href="/">
                        <motion.span
                            whileHover={{ scale: 1.05 }}
                            className="text-3xl font-extrabold gradient-text cursor-pointer inline-block"
                        >
                            YACHAYX
                        </motion.span>
                    </Link>
                    <p className="mt-2 text-surface-500">
                        Bienvenido de vuelta 👋
                    </p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-primary-100">
                    <form action={handleSubmit} className="space-y-5">
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-surface-600 mb-1.5"
                            >
                                Correo electrónico
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                placeholder="tu@correo.com"
                                className="w-full px-4 py-3 rounded-xl bg-surface-100 border-2 border-primary-100 text-foreground placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:border-primary-400 transition-all"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-surface-600 mb-1.5"
                            >
                                Contraseña
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                placeholder="••••••••"
                                className="w-full px-4 py-3 rounded-xl bg-surface-100 border-2 border-primary-100 text-foreground placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-400/50 focus:border-primary-400 transition-all"
                            />
                        </div>

                        {/* Error message */}
                        <AnimatePresence>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="rounded-xl bg-danger-500/10 border border-danger-500/20 px-4 py-3 text-sm text-danger-400"
                                >
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 rounded-xl font-semibold text-white animated-gradient shadow-lg shadow-primary-500/20 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer transition-shadow hover:shadow-primary-500/30"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg
                                        className="animate-spin h-5 w-5"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                        />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                        />
                                    </svg>
                                    Ingresando…
                                </span>
                            ) : (
                                "Iniciar Sesión"
                            )}
                        </motion.button>
                    </form>

                    <div className="mt-6 text-center text-sm text-surface-500">
                        ¿No tienes cuenta?{" "}
                        <Link
                            href="/register"
                            className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
                        >
                            Regístrate gratis
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
