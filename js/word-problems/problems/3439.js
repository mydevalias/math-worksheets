// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3439.
export default {
    sums: ['10 + 4 = 14', '14 + 4 = 18', '18 + 4 = 22', '22 + 4 = 26', '10 + 14 + 18 + 22 + 26 = 90'],
    en: {
        text: 'Emma sells ice cream for 5 days. On the first day she gets 10 dollars. Every next day she gets 4 dollars more than the day before. How much money does she get in the 5 days?',
        steps: ['The second day', 'The third day', 'The fourth day', 'The fifth day', 'All 5 days together'],
        unit: 'dollars',
    },
    zh: {
        text: '艾玛卖了5天冰淇淋。第一天收到10元，以后每天都比前一天多4元。5天她一共收到多少钱？',
        steps: ['第二天', '第三天', '第四天', '第五天', '5天一共'],
        unit: '元',
    },
    es: {
        text: 'Emma vende helados durante 5 días. El primer día recibe 10 euros. Cada día siguiente recibe 4 euros más que el día anterior. ¿Cuánto dinero recibe en los 5 días?',
        steps: ['El segundo día', 'El tercer día', 'El cuarto día', 'El quinto día', 'Los 5 días juntos'],
        unit: 'euros',
    },
    hi: {
        text: 'एमा 5 दिन आइसक्रीम बेचती है। पहले दिन उसे 10 रुपये मिलते हैं। हर अगले दिन पिछले दिन से 4 रुपये ज़्यादा मिलते हैं। 5 दिनों में उसे कुल कितने रुपये मिलते हैं?',
        steps: ['दूसरा दिन', 'तीसरा दिन', 'चौथा दिन', 'पाँचवाँ दिन', '5 दिन मिलाकर'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Emma vinde înghețată timp de 5 zile. În prima zi primește 10 lei. În fiecare zi următoare primește cu 4 lei mai mult decât în ziua dinainte. Câți lei primește în cele 5 zile?',
        steps: ['A doua zi', 'A treia zi', 'A patra zi', 'A cincea zi', 'Toate cele 5 zile'],
        unit: 'lei',
    },
    de: {
        text: 'Emma verkauft 5 Tage lang Eis. Am ersten Tag nimmt sie 10 Euro ein. An jedem weiteren Tag sind es 4 Euro mehr als am Tag davor. Wie viel Geld nimmt sie in den 5 Tagen ein?',
        steps: ['Der zweite Tag', 'Der dritte Tag', 'Der vierte Tag', 'Der fünfte Tag', 'Alle 5 Tage zusammen'],
        unit: 'Euro',
    },
};
