import { createClient } from "@/lib/supabase/server";
import { DEMO_EXERCISES } from "@/lib/demo-exercises";
import { DEMO_UNITS } from "@/lib/demo-data";
import LessonClient from "./LessonClient";
import { notFound } from "next/navigation";

interface LessonPageProps {
    params: Promise<{ id: string }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
    const { id: lessonId } = await params;

    let lessonTitle = "";
    let xpReward = 10;
    let exercises: any[] = [];
    let isDemo = true;

    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
            isDemo = false;
        }

        // Try to fetch from Supabase
        const { data: lesson } = await supabase
            .from("lessons")
            .select("*")
            .eq("id", lessonId)
            .single();

        if (lesson) {
            lessonTitle = lesson.title;
            xpReward = lesson.xp_reward;

            const { data: exerciseData } = await supabase
                .from("exercises")
                .select("*")
                .eq("lesson_id", lessonId)
                .order("sort_order", { ascending: true });

            if (exerciseData && exerciseData.length > 0) {
                exercises = exerciseData;
            }

            if (user) {
                isDemo = false;
            }
        }
    } catch (err) {
        console.error("Lesson page error:", err);
    }

    // Fallback to demo data
    if (exercises.length === 0) {
        const demoExercises = DEMO_EXERCISES[lessonId];
        if (demoExercises) {
            exercises = demoExercises;
            // Find lesson title from demo units
            for (const unit of DEMO_UNITS) {
                const lesson = unit.lessons.find((l) => l.id === lessonId);
                if (lesson) {
                    lessonTitle = lesson.title;
                    xpReward = lesson.xp_reward;
                    break;
                }
            }
        } else {
            notFound();
        }
    }

    return (
        <LessonClient
            lessonId={lessonId}
            lessonTitle={lessonTitle}
            xpReward={xpReward}
            exercises={exercises}
            isDemo={isDemo}
        />
    );
}
