// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3046.
export default {
    sums: ['30 x 100 = 3000', '3000 x 30 : 100 = 900', '3000 - 900 = 2100', '2100 x 50 : 100 = 1050', '2100 - 1050 - 100 = 950'],
    en: {
        text: 'A school has 30 rolls with 100 tickets each. The first class buys 30% of the tickets. The second class buys 50% of the rest. The third class buys 100 tickets. How many tickets are left?',
        steps: ['All the tickets', 'Tickets for the first class', 'Tickets that are left then', 'Tickets for the second class', 'Tickets left in the end'],
        unit: 'tickets',
    },
    zh: {
        text: '学校有30卷票，每卷100张。第一个班买了30%的票，第二个班买了剩下的50%，第三个班买了100张。还剩多少张票？',
        steps: ['所有的票', '第一个班买的', '这时剩下的票', '第二个班买的', '最后剩下的票'],
        unit: '张票',
    },
    es: {
        text: 'Un colegio tiene 30 rollos de 100 papeletas cada uno. La primera clase compra el 30% de las papeletas. La segunda compra el 50% del resto. La tercera compra 100 papeletas. ¿Cuántas papeletas quedan?',
        steps: ['Todas las papeletas', 'Papeletas de la primera clase', 'Papeletas que quedan entonces', 'Papeletas de la segunda clase', 'Papeletas que quedan al final'],
        unit: 'papeletas',
    },
    hi: {
        text: 'एक स्कूल के पास 100-100 टिकटों के 30 बंडल हैं। पहली कक्षा 30% टिकट खरीदती है। दूसरी कक्षा बाकी का 50% खरीदती है। तीसरी कक्षा 100 टिकट खरीदती है। कितने टिकट बचे?',
        steps: ['सारे टिकट', 'पहली कक्षा के टिकट', 'तब बचे हुए टिकट', 'दूसरी कक्षा के टिकट', 'आखिर में बचे टिकट'],
        unit: 'टिकट',
    },
    ro: {
        text: 'O școală are 30 de role cu câte 100 de bilete. Prima clasă cumpără 30% din bilete. A doua clasă cumpără 50% din rest. A treia clasă cumpără 100 de bilete. Câte bilete rămân?',
        steps: ['Toate biletele', 'Biletele primei clase', 'Biletele rămase atunci', 'Biletele clasei a doua', 'Biletele rămase la sfârșit'],
        unit: 'bilete',
    },
    de: {
        text: 'Eine Schule hat 30 Rollen mit je 100 Losen. Die erste Klasse kauft 30% der Lose. Die zweite Klasse kauft 50% vom Rest. Die dritte Klasse kauft 100 Lose. Wie viele Lose sind übrig?',
        steps: ['Alle Lose', 'Lose für die erste Klasse', 'Lose, die dann übrig sind', 'Lose für die zweite Klasse', 'Lose, die am Ende übrig sind'],
        unit: 'Lose',
    },
};
