"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function signUp(formData: FormData) {
    const supabase = await createClient();

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const username = formData.get("username") as string;
    const displayName = formData.get("displayName") as string;

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                username,
                display_name: displayName || username,
            },
        },
    });

    if (error) {
        return { error: error.message };
    }

    // Create profile
    if (data.user) {
        console.log("Creating/updating profile for user:", data.user.id);
        const { error: profileError } = await supabase.from("profiles").upsert({
            id: data.user.id,
            username,
            display_name: displayName || username,
            avatar_url: `https://api.dicebear.com/9.x/adventurer-neutral/svg?seed=${username}`,
            total_xp: 0,
            current_level: 1,
        });

        if (profileError) {
            console.error("Profile creation error:", profileError);
            return { error: "Error al crear el perfil: " + profileError.message };
        }

        // Initialize streak record
        const { error: streakError } = await supabase.from("streaks").upsert({
            user_id: data.user.id,
            current_streak: 0,
            longest_streak: 0,
            last_activity_date: null,
        });

        if (streakError) {
            console.error("Streak initialization error:", streakError);
        }
    }

    console.log("Signup successful, redirecting...");
    redirect("/learn");
}

export async function signIn(formData: FormData) {
    const supabase = await createClient();

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    console.log("Attempting sign in for:", email);
    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        console.error("Sign in error:", error.message);
        return { error: error.message };
    }

    console.log("Sign in successful, redirecting...");
    redirect("/learn");
}

export async function signOut() {
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/login");
}

export async function deleteAccount(formData?: FormData) {
    const supabase = await createClient();

    // Check auth
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("No user logged in");

    // Call securely the rpc function to trigger auth.users deletion mechanism
    const { error } = await supabase.rpc('delete_user');

    if (error) {
        console.error("Error deleting account:", error);
        throw new Error(error.message);
    }

    // Sign out to clear session completely
    await supabase.auth.signOut();
    redirect("/login");
}
