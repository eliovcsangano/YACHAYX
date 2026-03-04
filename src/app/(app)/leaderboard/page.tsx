import { createClient } from "@/lib/supabase/server";
import LeaderboardClient from "./LeaderboardClient";

// Helper to get the start of the current week (Monday)
function getWeekStart() {
    const d = new Date();
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
    const monday = new Date(d.setDate(diff));
    monday.setHours(0, 0, 0, 0);
    return monday.toISOString().split("T")[0]; // YYYY-MM-DD
}

// Demo data for previewing without DB
const DEMO_LEADERBOARD = [
    {
        user_id: "demo-1",
        username: "qhatu_master",
        display_name: "Inti Yupanqui",
        avatar_url: "https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=inti",
        weekly_xp: 4500,
        rank_position: 1,
    },
    {
        user_id: "demo-2",
        username: "pukllay_fan",
        display_name: "Killa Qori",
        avatar_url: "https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=killa",
        weekly_xp: 3850,
        rank_position: 2,
    },
    {
        user_id: "demo-3",
        username: "demo_user",
        display_name: "Usuario Demo",
        avatar_url: "https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=demo",
        weekly_xp: 2100,
        rank_position: 3,
    },
    {
        user_id: "demo-4",
        username: "runa_simi",
        display_name: "Amaru Inca",
        avatar_url: "https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=amaru",
        weekly_xp: 1250,
        rank_position: 4,
    },
];

export default async function LeaderboardPage() {
    let entries = DEMO_LEADERBOARD;
    let currentUserId = "demo-3";
    let isDemo = true;
    let currentTier: "bronze" | "silver" | "gold" | "diamond" = "gold";

    try {
        const supabase = await createClient();
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (user) {
            currentUserId = user.id;

            // 1. First find the user's current league
            const { data: entryInfo } = await supabase
                .from("leaderboard_entries")
                .select("league_id, leagues(tier)")
                .eq("user_id", user.id)
                .eq("week_start", getWeekStart())
                .single();

            if (entryInfo?.leagues) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                currentTier = (entryInfo.leagues as any)?.tier || "bronze";
            } else {
                // Fallback default for new users
                currentTier = "bronze";
            }

            // 2. Fetch the leaderboard for that tier
            const { data: boardData, error } = await supabase.rpc("get_leaderboard", {
                p_league_tier: currentTier,
                p_week_start: getWeekStart(),
            });

            if (!error && boardData && boardData.length > 0) {
                entries = boardData;
                isDemo = false;
            }
        }
    } catch (err) {
        console.error("Leaderboard fallback to demo:", err);
    }

    return (
        <LeaderboardClient
            entries={entries}
            currentUserId={currentUserId}
            currentTier={currentTier}
            isDemo={isDemo}
        />
    );
}
