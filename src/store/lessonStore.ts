import { create } from "zustand";

export interface Exercise {
    id: string;
    type: "multiple_choice" | "fill_blank" | "matching";
    question_data: Record<string, unknown>;
    answer_data: Record<string, unknown>;
    sort_order: number;
}

interface LessonState {
    // Lesson info
    lessonId: string | null;
    lessonTitle: string;
    xpReward: number;

    // Exercise flow
    exercises: Exercise[];
    currentIndex: number;
    answers: Record<number, boolean>; // index -> correct?

    // Hearts
    hearts: number;
    maxHearts: number;

    // Results
    isComplete: boolean;
    score: number;

    // Actions
    startLesson: (id: string, title: string, xpReward: number, exercises: Exercise[]) => void;
    submitAnswer: (isCorrect: boolean) => void;
    nextExercise: () => void;
    resetLesson: () => void;
}

export const useLessonStore = create<LessonState>((set, get) => ({
    lessonId: null,
    lessonTitle: "",
    xpReward: 0,
    exercises: [],
    currentIndex: 0,
    answers: {},
    hearts: 3,
    maxHearts: 3,
    isComplete: false,
    score: 0,

    startLesson: (id, title, xpReward, exercises) =>
        set({
            lessonId: id,
            lessonTitle: title,
            xpReward,
            exercises,
            currentIndex: 0,
            answers: {},
            hearts: 3,
            isComplete: false,
            score: 0,
        }),

    submitAnswer: (isCorrect) =>
        set((state) => {
            const newAnswers = { ...state.answers, [state.currentIndex]: isCorrect };
            const newHearts = isCorrect ? state.hearts : state.hearts - 1;

            // Check if lesson is over (no hearts or all exercises done)
            const allDone = Object.keys(newAnswers).length === state.exercises.length;
            const noHearts = newHearts <= 0;
            const isComplete = allDone || noHearts;

            // Calculate score
            const correctCount = Object.values(newAnswers).filter(Boolean).length;
            const score = Math.round((correctCount / state.exercises.length) * 100);

            return {
                answers: newAnswers,
                hearts: newHearts,
                isComplete,
                score: isComplete ? score : state.score,
            };
        }),

    nextExercise: () =>
        set((state) => ({
            currentIndex: Math.min(state.currentIndex + 1, state.exercises.length - 1),
        })),

    resetLesson: () =>
        set({
            lessonId: null,
            lessonTitle: "",
            xpReward: 0,
            exercises: [],
            currentIndex: 0,
            answers: {},
            hearts: 3,
            isComplete: false,
            score: 0,
        }),
}));
