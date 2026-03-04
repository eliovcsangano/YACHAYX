"use client";

import { motion } from "framer-motion";
import type { Unit } from "@/lib/types";

interface UnitHeaderProps {
    unit: Unit;
    index: number;
    completedCount: number;
    totalCount: number;
}

export default function UnitHeader({
    unit,
    index,
    completedCount,
    totalCount,
}: UnitHeaderProps) {
    const isFullyComplete = completedCount === totalCount && totalCount > 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="unit-header flex items-center justify-between gap-3"
        >
            <div className="flex items-center gap-3 min-w-0">
                <span className="text-2xl">{unit.icon_name}</span>
                <div className="min-w-0">
                    <h3 className="font-extrabold text-white text-sm leading-tight">
                        Unidad {index + 1} – {unit.title}
                    </h3>
                    <p className="text-[11px] text-white/75 mt-0.5 truncate">
                        {unit.description}
                    </p>
                </div>
            </div>

            {/* Badge */}
            <div className="shrink-0">
                <span className="bg-white/20 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {isFullyComplete ? "✅ Completa" : "Principiante"}
                </span>
            </div>
        </motion.div>
    );
}
