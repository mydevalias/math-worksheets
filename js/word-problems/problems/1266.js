// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1266.
export default {
    sums: ['4 x 30 = 120', '2 x 24 = 48', '120 + 48 = 168', '168 : 6 = 28'],
    en: {
        text: 'A family pays 30 dollars a month for water for 4 months. Then it pays 24 dollars a month for 2 months. What is the average price for a month in these 6 months?',
        steps: ['The first 4 months', 'The last 2 months', 'All the money', 'Shared among 6 months'],
        unit: 'dollars',
    },
    zh: {
        text: '一家人前4个月每月付水费30元，后2个月每月付24元。这6个月平均每月付多少钱？',
        steps: ['前4个月', '后2个月', '一共的钱', '平均分到6个月'],
        unit: '元',
    },
    es: {
        text: 'Una familia paga 30 euros al mes por el agua durante 4 meses. Luego paga 24 euros al mes durante 2 meses. ¿Cuál es la media por mes en esos 6 meses?',
        steps: ['Los 4 primeros meses', 'Los 2 últimos meses', 'Todo el dinero', 'Repartido entre 6 meses'],
        unit: 'euros',
    },
    hi: {
        text: 'एक परिवार 4 महीने तक पानी के लिए हर महीने 30 रुपये देता है। फिर 2 महीने तक हर महीने 24 रुपये देता है। इन 6 महीनों में एक महीने का औसत खर्च कितना है?',
        steps: ['पहले 4 महीने', 'आखिरी 2 महीने', 'सारे रुपये', '6 महीनों में बाँटो'],
        unit: 'रुपये',
    },
    ro: {
        text: 'O familie plătește 30 de lei pe lună pentru apă, timp de 4 luni. Apoi plătește 24 de lei pe lună, timp de 2 luni. Care este media pe lună în aceste 6 luni?',
        steps: ['Primele 4 luni', 'Ultimele 2 luni', 'Toți banii', 'Împărțiți la 6 luni'],
        unit: 'lei',
    },
    de: {
        text: 'Eine Familie bezahlt 4 Monate lang 30 Euro im Monat für Wasser. Dann bezahlt sie 2 Monate lang 24 Euro im Monat. Wie viel bezahlt sie in diesen 6 Monaten durchschnittlich im Monat?',
        steps: ['Die ersten 4 Monate', 'Die letzten 2 Monate', 'Das ganze Geld', 'Auf 6 Monate verteilt'],
        unit: 'Euro',
    },
};
