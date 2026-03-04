import { createClient } from "@/lib/supabase/server";
import type { Unit, LessonStatus } from "@/lib/types";
import { DEMO_UNITS, INITIAL_EMPTY_PROGRESS } from "@/lib/demo-data";
import LearnClient from "./LearnClient";

export const dynamic = "force-dynamic";

export default async function LearnPage() {
    let units: Unit[] = DEMO_UNITS;
    let userProgress: Record<string, LessonStatus> = INITIAL_EMPTY_PROGRESS;
    let isDemo = true;
    let userData = { xp: 0, level: 1, streak: 0 };

    try {
        const supabase = await createClient();

        const {
            data: { user },
        } = await supabase.auth.getUser();

        // Fetch units with their lessons
        const { data: unitsData, error: unitsError } = await supabase
            .from("units")
            .select("*, lessons(*)")
            .order("sort_order", { ascending: true });

        if (!unitsError && unitsData && unitsData.length > 0) {
            units = unitsData.map((unit) => ({
                ...unit,
                lessons: (unit.lessons || []).sort(
                    (a: { sort_order: number }, b: { sort_order: number }) =>
                        a.sort_order - b.sort_order
                ),
            }));
            isDemo = false;

            if (user) {
                // Fetch user progress
                const { data: progressData } = await supabase
                    .from("user_progress")
                    .select("lesson_id, status")
                    .eq("user_id", user.id);

                if (progressData) {
                    userProgress = {};
                    progressData.forEach((p) => {
                        userProgress[p.lesson_id] = p.status as LessonStatus;
                    });
                } else {
                    userProgress = {};
                }

                // Fetch profile and streak for sidebar
                const [profileRes, streakRes] = await Promise.all([
                    supabase.from("profiles").select("total_xp, current_level").eq("id", user.id).single(),
                    supabase.from("streaks").select("current_streak").eq("user_id", user.id).single(),
                ]);

                if (profileRes.data) {
                    userData.xp = profileRes.data.total_xp;
                    userData.level = profileRes.data.current_level;
                }
                if (streakRes.data) {
                    userData.streak = streakRes.data.current_streak;
                }
            }
        }
    } catch (err) {
        console.error("Learn page error:", err);
    }

    return (
        <LearnClient
            units={units}
            userProgress={userProgress}
            isDemo={isDemo}
            userData={userData}
        />
    );
}
