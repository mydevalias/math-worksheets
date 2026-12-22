// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1423.
export default {
    sums: ['4 x 60 = 240', '240 : 10 = 24', '240 : 20 = 12', '24 + 12 = 36'],
    en: {
        text: 'A small bell rings every 10 seconds. A big bell rings every 20 seconds. How many times do both bells ring in total in 4 minutes?',
        steps: ['The 4 minutes in seconds', 'The small bell', 'The big bell', 'Both bells together'],
        unit: 'times',
    },
    zh: {
        text: '小铃每10秒响一次，大铃每20秒响一次。4分钟里两个铃一共响多少次？',
        steps: ['把4分钟换成秒', '小铃响的次数', '大铃响的次数', '两个铃一共'],
        unit: '次',
    },
    es: {
        text: 'Una campana pequeña suena cada 10 segundos. Una grande suena cada 20 segundos. ¿Cuántas veces suenan las dos en total en 4 minutos?',
        steps: ['Los 4 minutos en segundos', 'La campana pequeña', 'La campana grande', 'Las dos juntas'],
        unit: 'veces',
    },
    hi: {
        text: 'एक छोटी घंटी हर 10 सेकंड में बजती है। एक बड़ी घंटी हर 20 सेकंड में बजती है। 4 मिनट में दोनों घंटियाँ कुल कितनी बार बजती हैं?',
        steps: ['4 मिनट सेकंड में', 'छोटी घंटी', 'बड़ी घंटी', 'दोनों मिलाकर'],
        unit: 'बार',
    },
    ro: {
        text: 'Un clopoțel sună la fiecare 10 secunde. Un clopot mare sună la fiecare 20 de secunde. De câte ori sună ambele în total în 4 minute?',
        steps: ['Cele 4 minute în secunde', 'Clopoțelul', 'Clopotul mare', 'Ambele împreună'],
        unit: 'ori',
    },
    de: {
        text: 'Eine kleine Glocke läutet alle 10 Sekunden, eine große alle 20 Sekunden. Wie oft läuten beide zusammen in 4 Minuten?',
        steps: ['Die 4 Minuten in Sekunden', 'Die kleine Glocke', 'Die große Glocke', 'Beide Glocken zusammen'],
        unit: 'Mal',
    },
};
