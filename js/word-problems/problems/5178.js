// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5178.
export default {
    sums: ['50 : 5 = 10', '50 - 10 = 40', '50 - 4 = 46', '46 - 40 = 6'],
    en: {
        text: 'A test has 50 questions. Eva gets one fifth of them wrong. Sam gets only 4 wrong. How many more right answers than Eva does Sam have?',
        steps: ['Eva\'s wrong answers', 'Eva\'s right answers', 'Sam\'s right answers', 'The difference'],
        unit: 'answers',
    },
    zh: {
        text: '一次考试有50道题。伊娃错了五分之一，萨姆只错了4道。萨姆答对的比伊娃多多少道？',
        steps: ['伊娃错的题', '伊娃对的题', '萨姆对的题', '相差多少'],
        unit: '个答案',
    },
    es: {
        text: 'Una prueba tiene 50 preguntas. Eva falla un quinto. Sam falla solo 4. ¿Cuántas respuestas correctas más que Eva tiene Sam?',
        steps: ['Fallos de Eva', 'Respuestas correctas de Eva', 'Respuestas correctas de Sam', 'La diferencia'],
        unit: 'respuestas',
    },
    hi: {
        text: 'एक परीक्षा में 50 सवाल हैं। ईवा के जवाबों का पाँचवाँ हिस्सा गलत है। सैम के केवल 4 गलत हैं। सैम के ईवा से कितने ज़्यादा जवाब सही हैं?',
        steps: ['ईवा के गलत जवाब', 'ईवा के सही जवाब', 'सैम के सही जवाब', 'दोनों का अंतर'],
        unit: 'जवाब',
    },
    ro: {
        text: 'Un test are 50 de întrebări. Eva greșește o cincime din ele. Sam greșește doar 4. Cu câte răspunsuri corecte are Sam mai mult decât Eva?',
        steps: ['Greșelile Evei', 'Răspunsurile corecte ale Evei', 'Răspunsurile corecte ale lui Sam', 'Diferența'],
        unit: 'răspunsuri',
    },
    de: {
        text: 'Ein Test hat 50 Fragen. Eva macht bei einem Fünftel davon Fehler. Sam macht nur 4 Fehler. Wie viele richtige Antworten hat Sam mehr als Eva?',
        steps: ['Evas Fehler', 'Evas richtige Antworten', 'Sams richtige Antworten', 'Der Unterschied'],
        unit: 'Antworten',
    },
};
