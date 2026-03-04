import type { Unit, LessonStatus } from "@/lib/types";

/**
 * Demo data used when Supabase is not yet configured.
 * This mirrors the seed.sql content so the UI can be previewed without a database.
 */
export const DEMO_UNITS: Unit[] = [
    {
        id: "a1000000-0000-0000-0000-000000000001",
        title: "Napaykuna (Saludos)",
        description: "Aprende los saludos básicos en quechua",
        sort_order: 1,
        icon_name: "👋",
        color_hex: "#f97316",
        lessons: [
            { id: "b1000000-0000-0000-0000-000000000001", unit_id: "a1000000-0000-0000-0000-000000000001", title: "Hola y Adiós", description: "Allillanchu, Tupananchiskama", sort_order: 1, xp_reward: 10 },
            { id: "b1000000-0000-0000-0000-000000000002", unit_id: "a1000000-0000-0000-0000-000000000001", title: "¿Cómo estás?", description: "Imaynallan kashanki", sort_order: 2, xp_reward: 10 },
            { id: "b1000000-0000-0000-0000-000000000003", unit_id: "a1000000-0000-0000-0000-000000000001", title: "Buenos días", description: "Allin punchaw, Allin tuta", sort_order: 3, xp_reward: 15 },
            { id: "b1000000-0000-0000-0000-000000000004", unit_id: "a1000000-0000-0000-0000-000000000001", title: "Presentarse", description: "Nuqap sutiy ...", sort_order: 4, xp_reward: 15 },
        ],
    },
    {
        id: "a1000000-0000-0000-0000-000000000002",
        title: "Yupanakuna (Números)",
        description: "Cuenta del 1 al 20 en quechua",
        sort_order: 2,
        icon_name: "🔢",
        color_hex: "#8b5cf6",
        lessons: [
            { id: "b1000000-0000-0000-0000-000000000005", unit_id: "a1000000-0000-0000-0000-000000000002", title: "Números 1-5", description: "Huk, Iskay, Kinsa, Tawa, Pichqa", sort_order: 1, xp_reward: 10 },
            { id: "b1000000-0000-0000-0000-000000000006", unit_id: "a1000000-0000-0000-0000-000000000002", title: "Números 6-10", description: "Suqta, Qanchis, Pusaq, Isqun, Chunka", sort_order: 2, xp_reward: 10 },
            { id: "b1000000-0000-0000-0000-000000000007", unit_id: "a1000000-0000-0000-0000-000000000002", title: "Números 11-15", description: "Chunka hukniyuq...", sort_order: 3, xp_reward: 15 },
            { id: "b1000000-0000-0000-0000-000000000008", unit_id: "a1000000-0000-0000-0000-000000000002", title: "Números 16-20", description: "Chunka suqtayuq...", sort_order: 4, xp_reward: 15 },
        ],
    },
    {
        id: "a1000000-0000-0000-0000-000000000003",
        title: "Ayllukuna (Familia)",
        description: "Vocabulario de la familia",
        sort_order: 3,
        icon_name: "👨‍👩‍👧‍👦",
        color_hex: "#ec4899",
        lessons: [
            { id: "b1000000-0000-0000-0000-000000000009", unit_id: "a1000000-0000-0000-0000-000000000003", title: "Padres", description: "Mama, Tayta", sort_order: 1, xp_reward: 10 },
            { id: "b1000000-0000-0000-0000-000000000010", unit_id: "a1000000-0000-0000-0000-000000000003", title: "Hermanos", description: "Turi, Ñaña, Pana, Wawqi", sort_order: 2, xp_reward: 10 },
            { id: "b1000000-0000-0000-0000-000000000011", unit_id: "a1000000-0000-0000-0000-000000000003", title: "Familia extendida", description: "Hatun mama, Hatun tayta", sort_order: 3, xp_reward: 15 },
        ],
    },
    {
        id: "a1000000-0000-0000-0000-000000000004",
        title: "Llinphikuna (Colores)",
        description: "Aprende los colores en quechua",
        sort_order: 4,
        icon_name: "🎨",
        color_hex: "#14b8a6",
        lessons: [
            { id: "b1000000-0000-0000-0000-000000000012", unit_id: "a1000000-0000-0000-0000-000000000004", title: "Colores primarios", description: "Puka, Qillu, Anqas", sort_order: 1, xp_reward: 10 },
            { id: "b1000000-0000-0000-0000-000000000013", unit_id: "a1000000-0000-0000-0000-000000000004", title: "Colores naturales", description: "Qumir, Yana, Yuraq", sort_order: 2, xp_reward: 10 },
            { id: "b1000000-0000-0000-0000-000000000014", unit_id: "a1000000-0000-0000-0000-000000000004", title: "Describir con colores", description: "Puka wayta, Yuraq rumi", sort_order: 3, xp_reward: 15 },
        ],
    },
    {
        id: "a1000000-0000-0000-0000-000000000005",
        title: "Uywakuna (Animales)",
        description: "Conoce los animales andinos",
        sort_order: 5,
        icon_name: "🦙",
        color_hex: "#f59e0b",
        lessons: [
            { id: "b1000000-0000-0000-0000-000000000015", unit_id: "a1000000-0000-0000-0000-000000000005", title: "Animales domésticos", description: "Allqu, Misi, Wallpa", sort_order: 1, xp_reward: 10 },
            { id: "b1000000-0000-0000-0000-000000000016", unit_id: "a1000000-0000-0000-0000-000000000005", title: "Animales andinos", description: "Llama, Kuntur, Puma", sort_order: 2, xp_reward: 10 },
            { id: "b1000000-0000-0000-0000-000000000017", unit_id: "a1000000-0000-0000-0000-000000000005", title: "Describir animales", description: "Hatun allqu, Huch'uy misi", sort_order: 3, xp_reward: 15 },
        ],
    },
];

/** Initial progress — always starts from scratch */
export const INITIAL_EMPTY_PROGRESS: Record<string, LessonStatus> = {};
