"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function submitLessonResult(lessonId: string, score: number, xpEarned: number) {
    try {
        const supabase = await createClient();

        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            return { success: false, error: "Not authenticated", isDemo: true };
        }

        // Call the RPC function we defined in schema.sql
        const { data, error } = await supabase.rpc("complete_lesson", {
            p_user_id: user.id,
            p_lesson_id: lessonId,
            p_score: score,
        });

        if (error) {
            console.error("Error completing lesson:", error);
            return { success: false, error: error.message };
        }

        // Force Next.js to re-fetch the layout (streak, xp, profile data)
        revalidatePath("/", "layout");

        // Consider it a success if we got here (some RPC versions might not return success: true explicitly)
        return { success: true, isDemo: false };
    } catch (err) {
        console.error("Unexpected error in complete_lesson:", err);
        return { success: false, error: "Unexpected error" };
    }
}
