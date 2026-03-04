export interface Unit {
    id: string;
    title: string;
    description: string;
    sort_order: number;
    icon_name: string;
    color_hex: string;
    lessons: Lesson[];
}

export interface Lesson {
    id: string;
    unit_id: string;
    title: string;
    description: string;
    sort_order: number;
    xp_reward: number;
    status?: LessonStatus;
}

export type LessonStatus = "locked" | "unlocked" | "in_progress" | "completed";

export interface UserProgress {
    id: string;
    user_id: string;
    lesson_id: string;
    status: LessonStatus;
    score: number;
    xp_earned: number;
    completed_at: string | null;
}

export interface Profile {
    id: string;
    username: string;
    display_name: string;
    avatar_url: string;
    total_xp: number;
    current_level: number;
    created_at: string;
    updated_at: string;
}

export interface Streak {
    id: string;
    user_id: string;
    current_streak: number;
    longest_streak: number;
    last_activity_date: string | null;
    updated_at: string;
}
