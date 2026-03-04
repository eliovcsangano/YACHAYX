import Navbar from "@/components/Navbar";
import { createClient } from "@/lib/supabase/server";

export default async function AppLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    let profile = null;
    let streak = null;

    if (user) {
        const { data: profileData } = await supabase
            .from("profiles")
            .select("total_xp, avatar_url")
            .eq("id", user.id)
            .single();
        profile = profileData;

        const { data: streakData } = await supabase
            .from("streaks")
            .select("current_streak")
            .eq("user_id", user.id)
            .single();
        streak = streakData;
    }

    return (
        <div className="min-h-dvh flex flex-col">
            <Navbar
                xp={profile?.total_xp ?? 0}
                streak={streak?.current_streak ?? 0}
                avatarUrl={profile?.avatar_url}
            />
            <main className="flex-1 pb-20 sm:pb-0">{children}</main>
        </div>
    );
}
