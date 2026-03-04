"use server";

import { createClient } from "@/lib/supabase/server";

export interface QuestsProgress {
    xpToday: number;
    lessonsToday: number;
    perfectLessonsToday: number;
}

export async function getDailyQuestsProgress(userId: string): Promise<QuestsProgress> {
    const supabase = await createClient();

    // Get start of today in UTC to match Supabase's `now()`
    const today = new Date();
    // A much safer way to get "today's" missions regardless of UTC offset
    // is to fetch everything from the last 24 hours.
    const last24h = new Date(today.getTime() - 24 * 60 * 60 * 1000);
    const todayStr = last24h.toISOString();

    // Buscar sesiones de aprendizaje de hoy
    const { data: sessions } = await supabase
        .from("learning_sessions")
        .select("xp_earned, score, completed_at")
        .eq("user_id", userId)
        .gte("completed_at", todayStr);

    let xpToday = 0;
    let lessonsToday = 0;
    let perfectLessonsToday = 0;

    if (sessions && sessions.length > 0) {
        lessonsToday = sessions.length;

        sessions.forEach(session => {
            xpToday += session.xp_earned || 0;
            // Se considera lección perfecta si el score es mayor a 90 o 100
            if (session.score && session.score >= 100) {
                perfectLessonsToday += 1;
            }
        });
    }

    return {
        xpToday,
        lessonsToday,
        perfectLessonsToday
    };
}
