-- =====================================================
-- QuechuaDuo — Exercise Seed Data
-- Run AFTER schema.sql and seed.sql in Supabase SQL Editor
-- =====================================================

-- ==================== UNIT 1: SALUDOS ====================

-- Lesson 1: Hola y Adiós
INSERT INTO public.exercises (id, lesson_id, type, question_data, answer_data, sort_order) VALUES
('c1000000-0000-0000-0000-000000000001', 'b1000000-0000-0000-0000-000000000001', 'multiple_choice',
  '{"prompt": "¿Cómo se dice \"hola\" en quechua?", "options": ["Allillanchu", "Ripuy", "Mikhuy", "Puñuy"], "hint": "Es una forma de saludo cordial"}',
  '{"correct": "Allillanchu"}', 1),

('c1000000-0000-0000-0000-000000000002', 'b1000000-0000-0000-0000-000000000001', 'multiple_choice',
  '{"prompt": "¿Cómo se dice \"Hasta luego\"?", "options": ["Tupananchiskama", "Allillanchu", "Mikhuy", "Puñuy"], "hint": "Se usa para despedirse"}',
  '{"correct": "Tupananchiskama"}', 2),

('c1000000-0000-0000-0000-000000000003', 'b1000000-0000-0000-0000-000000000001', 'fill_blank',
  '{"sentence": "___ es la forma de decir hola en quechua", "blank_index": 0, "word_bank": ["Allillanchu", "Mikhuy", "Puñuy"]}',
  '{"correct": "Allillanchu"}', 3),

('c1000000-0000-0000-0000-000000000004', 'b1000000-0000-0000-0000-000000000001', 'matching',
  '{"pairs": [{"left": "Allillanchu", "right": "Hola"}, {"left": "Tupananchiskama", "right": "Hasta luego"}, {"left": "Ari", "right": "Sí"}]}',
  '{"pairs": [{"left": "Allillanchu", "right": "Hola"}, {"left": "Tupananchiskama", "right": "Hasta luego"}, {"left": "Ari", "right": "Sí"}]}', 4),

-- Lesson 2: ¿Cómo estás?
('c1000000-0000-0000-0000-000000000005', 'b1000000-0000-0000-0000-000000000002', 'multiple_choice',
  '{"prompt": "¿Cómo se pregunta \"¿Cómo estás?\" en quechua?", "options": ["Imaynallan kashanki", "Ima sutiyki", "Hayk''a watayuq kanki", "Maymantan kanki"], "hint": "Imaynallan = cómo, kashanki = estás"}',
  '{"correct": "Imaynallan kashanki"}', 1),

('c1000000-0000-0000-0000-000000000006', 'b1000000-0000-0000-0000-000000000002', 'multiple_choice',
  '{"prompt": "¿Cómo dices \"Estoy bien\"?", "options": ["Allillanmi kashani", "Imaynallan kashanki", "Mana", "Ari"], "hint": "Allillan = bien"}',
  '{"correct": "Allillanmi kashani"}', 2),

('c1000000-0000-0000-0000-000000000007', 'b1000000-0000-0000-0000-000000000002', 'fill_blank',
  '{"sentence": "Imaynallan ___ (¿Cómo estás?)", "blank_index": 0, "word_bank": ["kashanki", "kashani", "kani"]}',
  '{"correct": "kashanki"}', 3),

('c1000000-0000-0000-0000-000000000008', 'b1000000-0000-0000-0000-000000000002', 'matching',
  '{"pairs": [{"left": "Imaynallan", "right": "¿Cómo?"}, {"left": "Kashanki", "right": "Estás"}, {"left": "Allillanmi", "right": "Bien"}]}',
  '{"pairs": [{"left": "Imaynallan", "right": "¿Cómo?"}, {"left": "Kashanki", "right": "Estás"}, {"left": "Allillanmi", "right": "Bien"}]}', 4),

-- Lesson 3: Buenos días
('c1000000-0000-0000-0000-000000000009', 'b1000000-0000-0000-0000-000000000003', 'multiple_choice',
  '{"prompt": "¿Cómo se dice \"Buenos días\" en quechua?", "options": ["Allin punchaw", "Allin tuta", "Allin ch''isi", "Allin p''unchaw"], "hint": "Punchaw = día"}',
  '{"correct": "Allin punchaw"}', 1),

('c1000000-0000-0000-0000-000000000010', 'b1000000-0000-0000-0000-000000000003', 'multiple_choice',
  '{"prompt": "¿Cómo se dice \"Buenas noches\"?", "options": ["Allin tuta", "Allin punchaw", "Allin ch''isi", "Allillanchu"], "hint": "Tuta = noche"}',
  '{"correct": "Allin tuta"}', 2),

('c1000000-0000-0000-0000-000000000011', 'b1000000-0000-0000-0000-000000000003', 'fill_blank',
  '{"sentence": "Allin ___ (Buenos días)", "blank_index": 0, "word_bank": ["punchaw", "tuta", "ch''isi"]}',
  '{"correct": "punchaw"}', 3),

('c1000000-0000-0000-0000-000000000012', 'b1000000-0000-0000-0000-000000000003', 'matching',
  '{"pairs": [{"left": "Allin punchaw", "right": "Buenos días"}, {"left": "Allin tuta", "right": "Buenas noches"}, {"left": "Allin ch''isi", "right": "Buenas tardes"}]}',
  '{"pairs": [{"left": "Allin punchaw", "right": "Buenos días"}, {"left": "Allin tuta", "right": "Buenas noches"}, {"left": "Allin ch''isi", "right": "Buenas tardes"}]}', 4),

-- Lesson 4: Presentarse
('c1000000-0000-0000-0000-000000000013', 'b1000000-0000-0000-0000-000000000004', 'multiple_choice',
  '{"prompt": "¿Cómo dices \"Mi nombre es...\" en quechua?", "options": ["Nuqap sutiy ...", "Nuqa kani ...", "Sutiy ...", "Imaynallan ..."], "hint": "Sutiy = mi nombre"}',
  '{"correct": "Nuqap sutiy ..."}', 1),

('c1000000-0000-0000-0000-000000000014', 'b1000000-0000-0000-0000-000000000004', 'fill_blank',
  '{"sentence": "Nuqap ___ María (Mi nombre es María)", "blank_index": 0, "word_bank": ["sutiy", "kashanki", "kani"]}',
  '{"correct": "sutiy"}', 2),

('c1000000-0000-0000-0000-000000000015', 'b1000000-0000-0000-0000-000000000004', 'multiple_choice',
  '{"prompt": "¿Cómo preguntas \"¿Cuál es tu nombre?\"", "options": ["Ima sutiyki?", "Nuqap sutiy...", "Imaynallan?", "Hayk''a watayuq kanki?"], "hint": "Sutiyki = tu nombre"}',
  '{"correct": "Ima sutiyki?"}', 3),

('c1000000-0000-0000-0000-000000000016', 'b1000000-0000-0000-0000-000000000004', 'matching',
  '{"pairs": [{"left": "Nuqa", "right": "Yo"}, {"left": "Sutiy", "right": "Mi nombre"}, {"left": "Sutiyki", "right": "Tu nombre"}]}',
  '{"pairs": [{"left": "Nuqa", "right": "Yo"}, {"left": "Sutiy", "right": "Mi nombre"}, {"left": "Sutiyki", "right": "Tu nombre"}]}', 4),

-- Additional Extended Exercises
('c1000000-0000-0000-0000-000000000101', 'b1000000-0000-0000-0000-000000000001', 'fill_blank', '{"sentence": "Allillanchu, ___ (Hola, sí)", "blank_index": 0, "word_bank": ["ari", "mana", "tupananchiskama"]}', '{"correct": "ari"}', 5),
('c1000000-0000-0000-0000-000000000102', 'b1000000-0000-0000-0000-000000000001', 'multiple_choice', '{"prompt": "¿Cómo se dice \"No\" en quechua?", "options": ["Mana", "Ari", "Allin", "Tuta"], "hint": "Lo opuesto a Ari"}', '{"correct": "Mana"}', 6),
('c1000000-0000-0000-0000-000000000107', 'b1000000-0000-0000-0000-000000000001', 'matching', '{"pairs": [{"left": "Mana", "right": "No"}, {"left": "Ari", "right": "Sí"}, {"left": "Allillanchu", "right": "Hola"}]}', '{"pairs": [{"left": "Mana", "right": "No"}, {"left": "Ari", "right": "Sí"}, {"left": "Allillanchu", "right": "Hola"}]}', 7),

('c1000000-0000-0000-0000-000000000103', 'b1000000-0000-0000-0000-000000000002', 'fill_blank', '{"sentence": "___ kashani (Estoy bien)", "blank_index": 0, "word_bank": ["Allillanmi", "Imaynallan", "Nuqa"]}', '{"correct": "Allillanmi"}', 5),
('c1000000-0000-0000-0000-000000000104', 'b1000000-0000-0000-0000-000000000002', 'multiple_choice', '{"prompt": "¿Qué respondes si te dicen \"Imaynallan kashanki\"?", "options": ["Allillanmi kashani", "Nuqap sutiy...", "Allin punchaw", "Ari"], "hint": "Es la respuesta natural a ¿cómo estás?"}', '{"correct": "Allillanmi kashani"}', 6),

('c1000000-0000-0000-0000-000000000105', 'b1000000-0000-0000-0000-000000000003', 'fill_blank', '{"sentence": "Allin ___ (Buenas tardes)", "blank_index": 0, "word_bank": ["ch''isi", "tuta", "punchaw"]}', '{"correct": "ch''isi"}', 5),
('c1000000-0000-0000-0000-000000000106', 'b1000000-0000-0000-0000-000000000003', 'multiple_choice', '{"prompt": "¿Cuál es el saludo de la tarde?", "options": ["Allin ch''isi", "Allin tuta", "Allin punchaw", "Allillanchu"], "hint": "Se usa cuando cae el sol"}', '{"correct": "Allin ch''isi"}', 6)

ON CONFLICT (id) DO NOTHING;
