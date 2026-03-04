"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateProfile(displayName: string, avatarUrl: string) {
    if (!displayName || displayName.trim().length === 0) {
        return { error: "El nombre no puede estar vacío" };
    }

    try {
        const supabase = await createClient();

        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (!user) {
            return { error: "No autenticado" };
        }

        console.log("Updating profile for user:", user.id, { displayName, avatarUrl });

        const { count, error } = await supabase
            .from("profiles")
            .update({
                display_name: displayName.trim(),
                avatar_url: avatarUrl,
            }, { count: "exact" })
            .eq("id", user.id);

        if (error) {
            console.error("Supabase error updating profile:", error);
            return { error: `Error de base de datos: ${error.message}` };
        }

        if (count === 0) {
            console.warn("No profile found to update with ID:", user.id);
            return { error: "No se encontró el perfil para actualizar. ¿Estás logueado correctamente?" };
        }

        console.log(`Profile updated successfully! Rows affected: ${count}`);
        revalidatePath("/", "layout");
        revalidatePath("/profile");
        return { success: true };
    } catch (err) {
        console.error("Unexpected error in updateProfile:", err);
        return { error: "Error inesperado" };
    }
}
