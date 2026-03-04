const fs = require('fs');

const lessons = [
    // UNIT 2
    {
        id: 'b1000000-0000-0000-0000-000000000006', exBase: 205, title: 'Números 6-10', items: [
            { t: 'mc', p: '¿Cómo se dice 6 en quechua?', o: ['Suqta', 'Qanchis', 'Pusaq', 'Isqun'], c: 'Suqta', h: '' },
            { t: 'mc', p: '¿Cuál es el número 10 en quechua?', o: ['Chunka', 'Pusaq', 'Suqta', 'Qanchis'], c: 'Chunka', h: 'La base decimal' },
            { t: 'fb', p: 'Suqta, Qanchis, ___ (6, 7, 8)', w: ['Pusaq', 'Chunka', 'Isqun'], c: 'Pusaq' },
            { t: 'ma', p: [{ l: 'Suqta', r: '6' }, { l: 'Qanchis', r: '7' }, { l: 'Chunka', r: '10' }] }
        ]
    },
    {
        id: 'b1000000-0000-0000-0000-000000000007', exBase: 209, title: 'Números 11-15', items: [
            { t: 'mc', p: '¿Cómo se dice 11 en quechua?', o: ['Chunka hukniyuq', 'Chunka iskayniyuq', 'Chunka', 'Huk'], c: 'Chunka hukniyuq', h: 'Diez con uno' },
            { t: 'mc', p: '¿Cuál es el número 15 en quechua?', o: ['Chunka pichqayuq', 'Chunka tawayuq', 'Chunka kinsayuq', 'Pichqa'], c: 'Chunka pichqayuq', h: 'Diez con cinco' },
            { t: 'fb', p: 'Chunka ___ (12)', w: ['iskayniyuq', 'hukniyuq', 'kinsayuq'], c: 'iskayniyuq' },
            { t: 'ma', p: [{ l: 'Chunka hukniyuq', r: '11' }, { l: 'Chunka iskayniyuq', r: '12' }, { l: 'Chunka kinsayuq', r: '13' }] }
        ]
    },
    {
        id: 'b1000000-0000-0000-0000-000000000008', exBase: 213, title: 'Números 16-20', items: [
            { t: 'mc', p: '¿Cómo se dice 20 en quechua?', o: ['Iskay chunka', 'Chunka', 'Kinsa chunka', 'Tawa chunka'], c: 'Iskay chunka', h: 'Dos dieces' },
            { t: 'mc', p: '¿Cuál es el número 16 en quechua?', o: ['Chunka suqtayuq', 'Chunka qanchisniyuq', 'Chunka pusaqniyuq', 'Chunka isqunniyuq'], c: 'Chunka suqtayuq', h: 'Diez con seis' },
            { t: 'fb', p: 'Chunka ___ (17)', w: ['qanchisniyuq', 'suqtayuq', 'isqunniyuq'], c: 'qanchisniyuq' },
            { t: 'ma', p: [{ l: 'Chunka suqtayuq', r: '16' }, { l: 'Chunka pusaqniyuq', r: '18' }, { l: 'Iskay chunka', r: '20' }] }
        ]
    },
    // UNIT 3 (Familia)
    {
        id: 'b1000000-0000-0000-0000-000000000009', exBase: 301, title: 'Padres', items: [
            { t: 'mc', p: '¿Cómo se dice "Madre" en quechua?', o: ['Mama', 'Tayta', 'Wawa', 'Churi'], c: 'Mama', h: '' },
            { t: 'mc', p: '¿Cómo se dice "Padre" en quechua?', o: ['Tayta', 'Mama', 'Turi', 'Pana'], c: 'Tayta', h: '' },
            { t: 'fb', p: '___ y Tayta (Madre y Padre)', w: ['Mama', 'Wawa', 'Qhari'], c: 'Mama' },
            { t: 'ma', p: [{ l: 'Mama', r: 'Madre' }, { l: 'Tayta', r: 'Padre' }, { l: 'Wawa', r: 'Bebé' }] }
        ]
    },
    {
        id: 'b1000000-0000-0000-0000-000000000010', exBase: 305, title: 'Hermanos', items: [
            { t: 'mc', p: '¿Cómo le dice una mujer a su hermana?', o: ['Ñaña', 'Pana', 'Turi', 'Wawqi'], c: 'Ñaña', h: '' },
            { t: 'mc', p: '¿Cómo le dice un hombre a su hermano?', o: ['Wawqi', 'Pana', 'Turi', 'Ñaña'], c: 'Wawqi', h: '' },
            { t: 'fb', p: '___ (Hermano de mujer)', w: ['Turi', 'Wawqi', 'Pana'], c: 'Turi' },
            { t: 'ma', p: [{ l: 'Ñaña', r: 'Hermana (de mujer)' }, { l: 'Pana', r: 'Hermana (de hombre)' }, { l: 'Turi', r: 'Hermano (de mujer)' }] }
        ]
    },
    {
        id: 'b1000000-0000-0000-0000-000000000011', exBase: 309, title: 'Familia Extendida', items: [
            { t: 'mc', p: '¿Cómo se dice "Abuelo" en quechua?', o: ['Hatun tayta', 'Hatun mama', 'Tayta', 'Ayllu'], c: 'Hatun tayta', h: 'Hombre grande/viejo' },
            { t: 'mc', p: '¿Cómo se dice "Abuela" en quechua?', o: ['Hatun mama', 'Hatun tayta', 'Mama', 'Ayllu'], c: 'Hatun mama', h: 'Mujer grande/vieja' },
            { t: 'fb', p: '___ (Familia)', w: ['Ayllu', 'Hatun', 'Llaqta'], c: 'Ayllu' },
            { t: 'ma', p: [{ l: 'Hatun tayta', r: 'Abuelo' }, { l: 'Hatun mama', r: 'Abuela' }, { l: 'Ayllu', r: 'Familia / Comunidad' }] }
        ]
    },
    // UNIT 4 (Colores)
    {
        id: 'b1000000-0000-0000-0000-000000000012', exBase: 401, title: 'Colores Primarios', items: [
            { t: 'mc', p: '¿Cómo se dice "Rojo"?', o: ['Puka', 'Qillu', 'Anqas', 'Yana'], c: 'Puka', h: '' },
            { t: 'mc', p: '¿Cómo se dice "Amarillo"?', o: ['Qillu', 'Puka', 'Anqas', 'Qumir'], c: 'Qillu', h: '' },
            { t: 'fb', p: '___ (Azul)', w: ['Anqas', 'Yuraq', 'Puka'], c: 'Anqas' },
            { t: 'ma', p: [{ l: 'Puka', r: 'Rojo' }, { l: 'Qillu', r: 'Amarillo' }, { l: 'Anqas', r: 'Azul' }] }
        ]
    },
    {
        id: 'b1000000-0000-0000-0000-000000000013', exBase: 405, title: 'Colores Naturales', items: [
            { t: 'mc', p: '¿Cómo se dice "Verde"?', o: ['Qumir', 'Yana', 'Yuraq', 'Puka'], c: 'Qumir', h: '' },
            { t: 'mc', p: '¿Cómo se dice "Negro"?', o: ['Yana', 'Yuraq', 'Qumir', 'Qillu'], c: 'Yana', h: '' },
            { t: 'fb', p: '___ (Blanco)', w: ['Yuraq', 'Yana', 'Anqas'], c: 'Yuraq' },
            { t: 'ma', p: [{ l: 'Qumir', r: 'Verde' }, { l: 'Yana', r: 'Negro' }, { l: 'Yuraq', r: 'Blanco' }] }
        ]
    },
    {
        id: 'b1000000-0000-0000-0000-000000000014', exBase: 409, title: 'Describir con Colores', items: [
            { t: 'mc', p: '¿Qué significa "Puka wayta"?', o: ['Flor roja', 'Flor blanca', 'Piedra roja', 'Casa roja'], c: 'Flor roja', h: 'Wayta es flor' },
            { t: 'mc', p: '¿Qué significa "Yuraq rumi"?', o: ['Piedra blanca', 'Piedra negra', 'Flor blanca', 'Perro blanco'], c: 'Piedra blanca', h: 'Rumi es piedra' },
            { t: 'fb', p: 'Yana ___ (Perro negro)', w: ['allqu', 'misi', 'wasi'], c: 'allqu' },
            { t: 'ma', p: [{ l: 'Puka wayta', r: 'Flor roja' }, { l: 'Yuraq rumi', r: 'Piedra blanca' }, { l: 'Yana allqu', r: 'Perro negro' }] }
        ]
    },
    // UNIT 5 (Animales)
    {
        id: 'b1000000-0000-0000-0000-000000000015', exBase: 501, title: 'Animales Domésticos', items: [
            { t: 'mc', p: '¿Cómo se dice "Perro"?', o: ['Allqu', 'Misi', 'Wallpa', 'Khuchi'], c: 'Allqu', h: '' },
            { t: 'mc', p: '¿Cómo se dice "Gato"?', o: ['Misi', 'Allqu', 'Wallpa', 'Pillpintu'], c: 'Misi', h: '' },
            { t: 'fb', p: '___ (Gallina)', w: ['Wallpa', 'Misi', 'Allqu'], c: 'Wallpa' },
            { t: 'ma', p: [{ l: 'Allqu', r: 'Perro' }, { l: 'Misi', r: 'Gato' }, { l: 'Wallpa', r: 'Gallina' }] }
        ]
    },
    {
        id: 'b1000000-0000-0000-0000-000000000016', exBase: 505, title: 'Animales Andinos', items: [
            { t: 'mc', p: '¿Cómo se dice "Cóndor"?', o: ['Kuntur', 'Llama', 'Puma', 'Amaru'], c: 'Kuntur', h: '' },
            { t: 'mc', p: '¿Cómo se llama el puma en quechua?', o: ['Puma', 'Kuntur', 'Llama', 'Vicuna'], c: 'Puma', h: '' },
            { t: 'fb', p: '___ (Llama)', w: ['Llama', 'Puma', 'Alpaqa'], c: 'Llama' },
            { t: 'ma', p: [{ l: 'Kuntur', r: 'Cóndor' }, { l: 'Puma', r: 'Puma' }, { l: 'Llama', r: 'Llama' }] }
        ]
    },
    {
        id: 'b1000000-0000-0000-0000-000000000017', exBase: 509, title: 'Describir Animales', items: [
            { t: 'mc', p: '¿Qué significa "Hatun allqu"?', o: ['Perro grande', 'Perro pequeño', 'Gato grande', 'Gato negro'], c: 'Perro grande', h: 'Hatun = grande' },
            { t: 'mc', p: '¿Qué significa "Huch\'uy misi"?', o: ['Gato pequeño', 'Perro pequeño', 'Gato grande', 'Gato blanco'], c: 'Gato pequeño', h: 'Huch\'uy = pequeño' },
            { t: 'fb', p: 'Yana ___ (Perro negro)', w: ['allqu', 'misi', 'llama'], c: 'allqu' },
            { t: 'ma', p: [{ l: 'Hatun allqu', r: 'Perro grande' }, { l: 'Huch\'uy misi', r: 'Gato pequeño' }, { l: 'Puka wallpa', r: 'Gallina roja' }] }
        ]
    }
];

let sql = `-- =====================================================\n-- AÑADIR TODOS LOS EJERCICIOS RESTANTES AL JUEGO\n-- =====================================================\n\nINSERT INTO public.exercises (id, lesson_id, type, question_data, answer_data, sort_order) VALUES\n`;
let ts = '';

let sqlVals = [];

lessons.forEach(lesson => {
    ts += `    "${lesson.id}": [\n`;
    let order = 1;
    lesson.items.forEach(item => {
        let exId = \`c1000000-0000-0000-0000-000000000\${String(item.exBase).padStart(3, '0')}\`;
        let typeStr, qData, aData;
        if(item.t === 'mc') {
            typeStr = 'multiple_choice';
            qData = {prompt: item.p, options: item.o, hint: item.h||""};
            aData = {correct: item.c};
        } else if(item.t === 'fb') {
            typeStr = 'fill_blank';
            qData = {sentence: item.p, blank_index: 0, word_bank: item.w};
            aData = {correct: item.c};
        } else if(item.t === 'ma') {
            typeStr = 'matching';
            qData = {pairs: item.p};
            aData = {pairs: item.p};
        }
        
        let qJSON = JSON.stringify(qData).replace(/'/g, "''");
        let aJSON = JSON.stringify(aData).replace(/'/g, "''");
        sqlVals.push(\`('\${exId}', '\${lesson.id}', '\${typeStr}', '\${qJSON}', '\${aJSON}', \${order})\`);
        
        ts += \`        {\\n            id: "demo-ex-\${item.exBase}",\\n            type: "\${typeStr}",\\n            question_data: \${JSON.stringify(qData)},\\n            answer_data: \${JSON.stringify(aData)},\\n            sort_order: \${order},\\n        },\\n\`;
        item.exBase++;
        order++;
    });
    ts += \`    ],\\n\`;
});

sql += sqlVals.join(',\\n') + '\\nON CONFLICT (id) DO NOTHING;\\n';

fs.writeFileSync('C:/Users/PC30-LAB05/.gemini/antigravity/brain/07262658-0dff-45ea-bd2e-519574fe57cd/add_all_missing_exercises.sql', sql);
fs.writeFileSync('C:/Users/PC30-LAB05/.gemini/antigravity/brain/07262658-0dff-45ea-bd2e-519574fe57cd/ts_append.txt', ts);
