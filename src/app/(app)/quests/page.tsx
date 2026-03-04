import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import QuestsClient from "./QuestsClient";
import { getDailyQuestsProgress } from "./actions";

export const dynamic = "force-dynamic";

export default async function QuestsPage() {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    // Obtener progreso de hoy
    const progress = await getDailyQuestsProgress(user.id);

    return <QuestsClient progress={progress} />;
}
