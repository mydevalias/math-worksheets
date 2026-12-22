// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2914.
export default {
    sums: ['16 x 2 = 32', '16 : 2 = 8', '8 + 4 = 12', '16 + 32 + 12 = 60', '100 - 60 = 40'],
    en: {
        text: 'There are 100 tickets for a game. Ben sells 16 tickets. Ana sells twice as many as Ben. Eva sells 4 more than half of Ben\'s number. How many tickets are left to sell?',
        steps: ['Tickets Ana sells', 'Half of Ben\'s tickets', 'Tickets Eva sells', 'All the sold tickets', 'Tickets that are left'],
        unit: 'tickets',
    },
    zh: {
        text: '一场比赛有100张票。本卖了16张，安娜卖的是本的两倍，伊娃卖的比本的一半多4张。还剩多少张票没卖？',
        steps: ['安娜卖的票', '本的票的一半', '伊娃卖的票', '卖出的票一共', '剩下的票'],
        unit: '张票',
    },
    es: {
        text: 'Hay 100 entradas para un partido. Ben vende 16. Ana vende el doble que Ben. Eva vende 4 más que la mitad de las de Ben. ¿Cuántas entradas quedan por vender?',
        steps: ['Entradas que vende Ana', 'La mitad de las de Ben', 'Entradas que vende Eva', 'Todas las entradas vendidas', 'Entradas que quedan'],
        unit: 'entradas',
    },
    hi: {
        text: 'एक मैच के 100 टिकट हैं। बेन 16 टिकट बेचता है। आना बेन से दुगुने टिकट बेचती है। ईवा बेन के आधे से 4 ज़्यादा टिकट बेचती है। कितने टिकट बेचने बाकी हैं?',
        steps: ['आना के बेचे टिकट', 'बेन के टिकटों का आधा', 'ईवा के बेचे टिकट', 'सारे बिके हुए टिकट', 'बचे हुए टिकट'],
        unit: 'टिकट',
    },
    ro: {
        text: 'Sunt 100 de bilete pentru un meci. Ben vinde 16 bilete. Ana vinde de două ori mai multe decât Ben. Eva vinde cu 4 mai multe decât jumătate din câte vinde Ben. Câte bilete mai sunt de vândut?',
        steps: ['Biletele vândute de Ana', 'Jumătate din biletele lui Ben', 'Biletele vândute de Eva', 'Toate biletele vândute', 'Biletele rămase'],
        unit: 'bilete',
    },
    de: {
        text: 'Für ein Spiel gibt es 100 Karten. Ben verkauft 16 Karten. Ana verkauft doppelt so viele wie Ben. Eva verkauft 4 mehr als die Hälfte von Bens Anzahl. Wie viele Karten sind noch zu verkaufen?',
        steps: ['Karten von Ana', 'Die Hälfte von Bens Karten', 'Karten von Eva', 'Alle verkauften Karten', 'Karten, die übrig sind'],
        unit: 'Karten',
    },
};
