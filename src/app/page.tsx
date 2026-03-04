"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-dvh flex flex-col">
      {/* Navbar */}
      <nav className="bg-primary-400 shadow-md">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <Link href="/" className="flex items-center gap-2">
              <img src="/logo.png" alt="YACHAYX Logo" className="w-10 h-10 object-contain" />
              <span className="text-2xl font-extrabold text-white tracking-tight">
                YACHAYX
              </span>
            </Link>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1.5">
                <span className="text-sm">🔥</span>
                <span className="text-sm font-bold text-white">5 días</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1.5">
                <span className="text-sm">⚡</span>
                <span className="text-sm font-bold text-white">120 XP</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/20 rounded-full px-3 py-1.5">
                <span className="text-sm">💎</span>
                <span className="text-sm font-bold text-white">3</span>
              </div>
            </div>
          </div>
        </div>
      </nav>
      {/* Rainbow bar */}
      <div className="rainbow-bar" />

      {/* Hero section */}
      <div className="flex-1 flex flex-col items-center justify-center bg-primary-50 px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-primary-400 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-8 uppercase tracking-wider"
          >
            <span>🌻</span> Quechua Chanka — Ayacucho, Perú
          </motion.div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-4xl sm:text-6xl font-extrabold text-foreground leading-tight mb-4"
          >
            ¡Ama Qunqaychu!
            <br />
            <span className="text-primary-600">¡No lo olvides!</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-surface-500 text-base sm:text-lg max-w-md mx-auto mb-10"
          >
            Aprende el idioma de los Incas con lecciones que aumentan de
            dificultad: desde vocabulario básico hasta construir oraciones completas.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <Link href="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 rounded-full font-bold text-xl text-white bg-accent-600 cursor-pointer shadow-lg shadow-accent-500/30 hover:shadow-accent-500/50 transition-shadow flex items-center gap-2 mx-auto"
              >
                ¡Empezar ahora! <span className="text-lg">▶</span>
              </motion.button>
            </Link>
          </motion.div>

          {/* Login link */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="mt-6 text-sm text-surface-400"
          >
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="text-primary-600 font-semibold hover:underline">
              Inicia sesión
            </Link>
          </motion.p>
        </motion.div>
      </div>

      {/* Color blocks decoration at the bottom */}
      <div className="flex h-6">
        <div className="flex-1 bg-primary-400" />
        <div className="flex-1 bg-accent-500" />
        <div className="flex-1 bg-blue-500" />
        <div className="flex-1 bg-yellow-400" />
        <div className="flex-1 bg-red-400" />
        <div className="flex-1 bg-purple-500" />
      </div>
    </div>
  );
}
