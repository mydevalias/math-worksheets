// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5940.
export default {
    sums: ['20 + 5 = 25', '25 + 5 = 30', '30 + 5 = 35', '35 + 5 = 40', '20 + 25 + 30 + 35 + 40 = 150'],
    en: {
        text: 'A class collects empty bottles for 5 days. On the first day it collects 20 bottles. Every next day it collects 5 bottles more than the day before. How many bottles does it collect in total?',
        steps: ['Second day', 'Third day', 'Fourth day', 'Fifth day', 'All 5 days together'],
        unit: 'bottles',
    },
    zh: {
        text: '一个班用5天收集空瓶子。第一天收集了20个，以后每天都比前一天多收集5个。一共收集了多少个瓶子？',
        steps: ['第二天', '第三天', '第四天', '第五天', '5天一共'],
        unit: '个瓶子',
    },
    es: {
        text: 'Una clase recoge botellas vacías durante 5 días. El primer día recoge 20. Cada día siguiente recoge 5 más que el día anterior. ¿Cuántas botellas recoge en total?',
        steps: ['Segundo día', 'Tercer día', 'Cuarto día', 'Quinto día', 'Los 5 días juntos'],
        unit: 'botellas',
    },
    hi: {
        text: 'एक कक्षा 5 दिन तक खाली बोतलें इकट्ठी करती है। पहले दिन 20 बोतलें मिलती हैं। हर अगले दिन पिछले दिन से 5 ज़्यादा मिलती हैं। कुल कितनी बोतलें इकट्ठी होती हैं?',
        steps: ['दूसरा दिन', 'तीसरा दिन', 'चौथा दिन', 'पाँचवाँ दिन', '5 दिन मिलाकर'],
        unit: 'बोतलें',
    },
    ro: {
        text: 'O clasă adună sticle goale timp de 5 zile. În prima zi adună 20 de sticle. În fiecare zi următoare adună cu 5 mai multe decât în ziua dinainte. Câte sticle adună în total?',
        steps: ['A doua zi', 'A treia zi', 'A patra zi', 'A cincea zi', 'Toate cele 5 zile împreună'],
        unit: 'sticle',
    },
    de: {
        text: 'Eine Klasse sammelt 5 Tage lang leere Flaschen. Am ersten Tag sammelt sie 20 Flaschen. An jedem nächsten Tag sammelt sie 5 Flaschen mehr als am Tag davor. Wie viele Flaschen sammelt sie insgesamt?',
        steps: ['Zweiter Tag', 'Dritter Tag', 'Vierter Tag', 'Fünfter Tag', 'Alle 5 Tage zusammen'],
        unit: 'Flaschen',
    },
};
