// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3307.
export default {
    sums: ['3 + 5 = 8', '8 x 30 = 240', '240 : 60 = 4'],
    en: {
        text: 'Leo runs for 30 minutes at a time. In the first week he runs on 3 days, and in the second week on 5 days. How many hours does he run in the two weeks?',
        steps: ['Days he runs', 'All the minutes', 'The same in hours'],
        unit: 'hours',
    },
    zh: {
        text: '利奥每次跑步30分钟。第一周他跑了3天，第二周跑了5天。两周他一共跑了多少个小时？',
        steps: ['跑步的天数', '一共的分钟数', '换成小时'],
        unit: '小时',
    },
    es: {
        text: 'Leo corre 30 minutos cada vez. La primera semana corre 3 días y la segunda semana corre 5 días. ¿Cuántas horas corre en las dos semanas?',
        steps: ['Días que corre', 'Todos los minutos', 'Lo mismo en horas'],
        unit: 'horas',
    },
    hi: {
        text: 'लियो हर बार 30 मिनट दौड़ता है। पहले हफ़्ते वह 3 दिन और दूसरे हफ़्ते 5 दिन दौड़ता है। दोनों हफ़्तों में वह कितने घंटे दौड़ता है?',
        steps: ['दौड़ने के दिन', 'सारे मिनट', 'यही घंटों में'],
        unit: 'घंटे',
    },
    ro: {
        text: 'Leo aleargă câte 30 de minute. În prima săptămână aleargă în 3 zile, iar în a doua în 5 zile. Câte ore aleargă în cele două săptămâni?',
        steps: ['Zilele în care aleargă', 'Toate minutele', 'Același timp în ore'],
        unit: 'ore',
    },
    de: {
        text: 'Leo läuft jedes Mal 30 Minuten. In der ersten Woche läuft er an 3 Tagen und in der zweiten an 5 Tagen. Wie viele Stunden läuft er in beiden Wochen?',
        steps: ['Tage, an denen er läuft', 'Alle Minuten', 'Das Gleiche in Stunden'],
        unit: 'Stunden',
    },
};
