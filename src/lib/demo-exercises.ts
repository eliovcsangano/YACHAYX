import type { Exercise } from "@/store/lessonStore";
import { EXTRA_EXERCISES } from "./extra-demo-exercises";

/**
 * Demo exercises for preview without Supabase.
 * Maps lesson ID -> exercises array.
 */
export const DEMO_EXERCISES: Record<string, Exercise[]> = {
    "b1000000-0000-0000-0000-000000000001": [
        {
            id: "demo-ex-1",
            type: "multiple_choice",
            question_data: {
                prompt: '¿Cómo se dice "hola" en quechua?',
                options: ["Allillanchu", "Ripuy", "Mikhuy", "Puñuy"],
                hint: "Es una forma de saludo cordial",
            },
            answer_data: { correct: "Allillanchu" },
            sort_order: 1,
        },
        {
            id: "demo-ex-2",
            type: "multiple_choice",
            question_data: {
                prompt: '¿Cómo se dice "Hasta luego"?',
                options: ["Tupananchiskama", "Allillanchu", "Mikhuy", "Puñuy"],
                hint: "Se usa para despedirse",
            },
            answer_data: { correct: "Tupananchiskama" },
            sort_order: 2,
        },
        {
            id: "demo-ex-3",
            type: "fill_blank",
            question_data: {
                sentence: "___ es la forma de decir hola en quechua",
                blank_index: 0,
                word_bank: ["Allillanchu", "Mikhuy", "Puñuy"],
            },
            answer_data: { correct: "Allillanchu" },
            sort_order: 3,
        },
        {
            id: "demo-ex-4",
            type: "matching",
            question_data: {
                pairs: [
                    { left: "Allillanchu", right: "Hola" },
                    { left: "Tupananchiskama", right: "Hasta luego" },
                    { left: "Ari", right: "Sí" },
                ],
            },
            answer_data: {
                pairs: [
                    { left: "Allillanchu", right: "Hola" },
                    { left: "Tupananchiskama", right: "Hasta luego" },
                    { left: "Ari", right: "Sí" },
                ],
            },
            sort_order: 4,
        },
        {
            id: "demo-ex-101",
            type: "fill_blank",
            question_data: {
                sentence: "Allillanchu, ___ (Hola, sí)",
                blank_index: 0,
                word_bank: ["ari", "mana", "tupananchiskama"],
            },
            answer_data: { correct: "ari" },
            sort_order: 5,
        },
        {
            id: "demo-ex-102",
            type: "multiple_choice",
            question_data: {
                prompt: '¿Cómo se dice "No" en quechua?',
                options: ["Mana", "Ari", "Allin", "Tuta"],
                hint: "Lo opuesto a Ari",
            },
            answer_data: { correct: "Mana" },
            sort_order: 6,
        },
        {
            id: "demo-ex-107",
            type: "matching",
            question_data: {
                pairs: [
                    { left: "Mana", right: "No" },
                    { left: "Ari", right: "Sí" },
                    { left: "Allillanchu", right: "Hola" }
                ],
            },
            answer_data: {
                pairs: [
                    { left: "Mana", right: "No" },
                    { left: "Ari", right: "Sí" },
                    { left: "Allillanchu", right: "Hola" }
                ],
            },
            sort_order: 7,
        },
    ],
    "b1000000-0000-0000-0000-000000000002": [
        {
            id: "demo-ex-5",
            type: "multiple_choice",
            question_data: {
                prompt: '¿Cómo se pregunta "¿Cómo estás?" en quechua?',
                options: ["Imaynallan kashanki", "Ima sutiyki", "Hayk'a watayuq kanki", "Maymantan kanki"],
                hint: "Imaynallan = cómo, kashanki = estás",
            },
            answer_data: { correct: "Imaynallan kashanki" },
            sort_order: 1,
        },
        {
            id: "demo-ex-6",
            type: "multiple_choice",
            question_data: {
                prompt: '¿Cómo dices "Estoy bien"?',
                options: ["Allillanmi kashani", "Imaynallan kashanki", "Mana", "Ari"],
                hint: "Allillan = bien",
            },
            answer_data: { correct: "Allillanmi kashani" },
            sort_order: 2,
        },
        {
            id: "demo-ex-7",
            type: "fill_blank",
            question_data: {
                sentence: "Imaynallan ___ (¿Cómo estás?)",
                blank_index: 0,
                word_bank: ["kashanki", "kashani", "kani"],
            },
            answer_data: { correct: "kashanki" },
            sort_order: 3,
        },
        {
            id: "demo-ex-8",
            type: "matching",
            question_data: {
                pairs: [
                    { left: "Imaynallan", right: "¿Cómo?" },
                    { left: "Kashanki", right: "Estás" },
                    { left: "Allillanmi", right: "Bien" },
                ],
            },
            answer_data: {
                pairs: [
                    { left: "Imaynallan", right: "¿Cómo?" },
                    { left: "Kashanki", right: "Estás" },
                    { left: "Allillanmi", right: "Bien" },
                ],
            },
            sort_order: 4,
        },
        {
            id: "demo-ex-103",
            type: "fill_blank",
            question_data: {
                sentence: "___ kashani (Estoy bien)",
                blank_index: 0,
                word_bank: ["Allillanmi", "Imaynallan", "Nuqa"],
            },
            answer_data: { correct: "Allillanmi" },
            sort_order: 5,
        },
        {
            id: "demo-ex-104",
            type: "multiple_choice",
            question_data: {
                prompt: '¿Qué respondes si te dicen "Imaynallan kashanki"?',
                options: ["Allillanmi kashani", "Nuqap sutiy...", "Allin punchaw", "Ari"],
                hint: "Es la respuesta natural a ¿cómo estás?",
            },
            answer_data: { correct: "Allillanmi kashani" },
            sort_order: 6,
        },
    ],
    "b1000000-0000-0000-0000-000000000003": [
        {
            id: "demo-ex-9",
            type: "multiple_choice",
            question_data: {
                prompt: '¿Cómo se dice "Buenos días" en quechua?',
                options: ["Allin punchaw", "Allin tuta", "Allin ch'isi", "Allin wata"],
                hint: "Punchaw = día",
            },
            answer_data: { correct: "Allin punchaw" },
            sort_order: 1,
        },
        {
            id: "demo-ex-10",
            type: "multiple_choice",
            question_data: {
                prompt: '¿Cómo se dice "Buenas noches"?',
                options: ["Allin tuta", "Allin punchaw", "Allin ch'isi", "Allillanchu"],
                hint: "Tuta = noche",
            },
            answer_data: { correct: "Allin tuta" },
            sort_order: 2,
        },
        {
            id: "demo-ex-11",
            type: "fill_blank",
            question_data: {
                sentence: "Allin ___ (Buenos días)",
                blank_index: 0,
                word_bank: ["punchaw", "tuta", "ch'isi"],
            },
            answer_data: { correct: "punchaw" },
            sort_order: 3,
        },
        {
            id: "demo-ex-12",
            type: "matching",
            question_data: {
                pairs: [
                    { left: "Allin punchaw", right: "Buenos días" },
                    { left: "Allin tuta", right: "Buenas noches" },
                    { left: "Allin ch'isi", right: "Buenas tardes" },
                ],
            },
            answer_data: {
                pairs: [
                    { left: "Allin punchaw", right: "Buenos días" },
                    { left: "Allin tuta", right: "Buenas noches" },
                    { left: "Allin ch'isi", right: "Buenas tardes" },
                ],
            },
            sort_order: 4,
        },
        {
            id: "demo-ex-105",
            type: "fill_blank",
            question_data: {
                sentence: "Allin ___ (Buenas tardes)",
                blank_index: 0,
                word_bank: ["ch'isi", "tuta", "punchaw"],
            },
            answer_data: { correct: "ch'isi" },
            sort_order: 5,
        },
        {
            id: "demo-ex-106",
            type: "multiple_choice",
            question_data: {
                prompt: '¿Cuál es el saludo de la tarde?',
                options: ["Allin ch'isi", "Allin tuta", "Allin punchaw", "Allillanchu"],
                hint: "Se usa cuando cae el sol",
            },
            answer_data: { correct: "Allin ch'isi" },
            sort_order: 6,
        },
    ],
    "b1000000-0000-0000-0000-000000000005": [
        {
            id: "demo-ex-201",
            type: "multiple_choice",
            question_data: {
                prompt: '¿Cómo se dice el número 1 en quechua?',
                options: ["Huk", "Iskay", "Kinsa", "Tawa"],
                hint: "Es el primer número",
            },
            answer_data: { correct: "Huk" },
            sort_order: 1,
        },
        {
            id: "demo-ex-202",
            type: "multiple_choice",
            question_data: {
                prompt: '¿Cuál es el número 3 en quechua?',
                options: ["Kinsa", "Iskay", "Pichqa", "Huk"],
                hint: "Termina en sa",
            },
            answer_data: { correct: "Kinsa" },
            sort_order: 2,
        },
        {
            id: "demo-ex-203",
            type: "fill_blank",
            question_data: {
                sentence: "Kinsa, Tawa, ___ (3, 4, 5)",
                blank_index: 0,
                word_bank: ["Pichqa", "Iskay", "Huk"],
            },
            answer_data: { correct: "Pichqa" },
            sort_order: 3,
        },
        {
            id: "demo-ex-204",
            type: "matching",
            question_data: {
                pairs: [
                    { left: "Huk", right: "1" },
                    { left: "Iskay", right: "2" },
                    { left: "Tawa", right: "4" }
                ],
            },
            answer_data: {
                pairs: [
                    { left: "Huk", right: "1" },
                    { left: "Iskay", right: "2" },
                    { left: "Tawa", right: "4" }
                ],
            },
            sort_order: 4,
        },
    ],
    ...EXTRA_EXERCISES,
};
