-- =====================================================
-- QuechuaDuo — Seed Data: Units & Lessons
-- Run this AFTER schema.sql in Supabase SQL Editor
-- =====================================================

-- ===================== UNITS =====================
INSERT INTO public.units (id, title, description, sort_order, icon_name, color_hex) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'Napaykuna (Saludos)', 'Aprende los saludos básicos en quechua', 1, '👋', '#f97316'),
  ('a1000000-0000-0000-0000-000000000002', 'Yupanakuna (Números)', 'Cuenta del 1 al 20 en quechua', 2, '🔢', '#8b5cf6'),
  ('a1000000-0000-0000-0000-000000000003', 'Ayllukuna (Familia)', 'Vocabulario de la familia', 3, '👨‍👩‍👧‍👦', '#ec4899'),
  ('a1000000-0000-0000-0000-000000000004', 'Llinphikuna (Colores)', 'Aprende los colores en quechua', 4, '🎨', '#14b8a6'),
  ('a1000000-0000-0000-0000-000000000005', 'Uywakuna (Animales)', 'Conoce los animales andinos', 5, '🦙', '#f59e0b')
ON CONFLICT (id) DO NOTHING;


-- ===================== LESSONS =====================

-- Unit 1: Saludos (4 lessons)
INSERT INTO public.lessons (id, unit_id, title, description, sort_order, xp_reward) VALUES
  ('b1000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000001', 'Hola y Adiós', 'Allillanchu, Tupananchiskama', 1, 10),
  ('b1000000-0000-0000-0000-000000000002', 'a1000000-0000-0000-0000-000000000001', '¿Cómo estás?', 'Imaynallan kashanki', 2, 10),
  ('b1000000-0000-0000-0000-000000000003', 'a1000000-0000-0000-0000-000000000001', 'Buenos días', 'Allin punchaw, Allin tuta', 3, 15),
  ('b1000000-0000-0000-0000-000000000004', 'a1000000-0000-0000-0000-000000000001', 'Presentarse', 'Nuqap sutiy ...', 4, 15)
ON CONFLICT (id) DO NOTHING;

-- Unit 2: Números (4 lessons)
INSERT INTO public.lessons (id, unit_id, title, description, sort_order, xp_reward) VALUES
  ('b1000000-0000-0000-0000-000000000005', 'a1000000-0000-0000-0000-000000000002', 'Números 1-5', 'Huk, Iskay, Kinsa, Tawa, Pichqa', 1, 10),
  ('b1000000-0000-0000-0000-000000000006', 'a1000000-0000-0000-0000-000000000002', 'Números 6-10', 'Suqta, Qanchis, Pusaq, Isqun, Chunka', 2, 10),
  ('b1000000-0000-0000-0000-000000000007', 'a1000000-0000-0000-0000-000000000002', 'Números 11-15', 'Chunka hukniyuq...', 3, 15),
  ('b1000000-0000-0000-0000-000000000008', 'a1000000-0000-0000-0000-000000000002', 'Números 16-20', 'Chunka suqtayuq...', 4, 15)
ON CONFLICT (id) DO NOTHING;

-- Unit 3: Familia (3 lessons)
INSERT INTO public.lessons (id, unit_id, title, description, sort_order, xp_reward) VALUES
  ('b1000000-0000-0000-0000-000000000009', 'a1000000-0000-0000-0000-000000000003', 'Padres', 'Mama, Tayta', 1, 10),
  ('b1000000-0000-0000-0000-000000000010', 'a1000000-0000-0000-0000-000000000003', 'Hermanos', 'Turi, Ñaña, Pana, Wawqi', 2, 10),
  ('b1000000-0000-0000-0000-000000000011', 'a1000000-0000-0000-0000-000000000003', 'Familia extendida', 'Hatun mama, Hatun tayta', 3, 15)
ON CONFLICT (id) DO NOTHING;

-- Unit 4: Colores (3 lessons)
INSERT INTO public.lessons (id, unit_id, title, description, sort_order, xp_reward) VALUES
  ('b1000000-0000-0000-0000-000000000012', 'a1000000-0000-0000-0000-000000000004', 'Colores primarios', 'Puka, Qillu, Anqas', 1, 10),
  ('b1000000-0000-0000-0000-000000000013', 'a1000000-0000-0000-0000-000000000004', 'Colores naturales', 'Qumir, Yana, Yuraq', 2, 10),
  ('b1000000-0000-0000-0000-000000000014', 'a1000000-0000-0000-0000-000000000004', 'Describir con colores', 'Puka wayta, Yuraq rumi', 3, 15)
ON CONFLICT (id) DO NOTHING;

-- Unit 5: Animales (3 lessons)
INSERT INTO public.lessons (id, unit_id, title, description, sort_order, xp_reward) VALUES
  ('b1000000-0000-0000-0000-000000000015', 'a1000000-0000-0000-0000-000000000005', 'Animales domésticos', 'Allqu, Misi, Wallpa', 1, 10),
  ('b1000000-0000-0000-0000-000000000016', 'a1000000-0000-0000-0000-000000000005', 'Animales andinos', 'Llama, Kuntur, Puma', 2, 10),
  ('b1000000-0000-0000-0000-000000000017', 'a1000000-0000-0000-0000-000000000005', 'Describir animales', 'Hatun allqu, Huch''uy misi', 3, 15)
ON CONFLICT (id) DO NOTHING;
