// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 41.
export default {
    sums: ['10 x 40 = 400', '12 - 10 = 2', '40 x 5 : 100 = 2', '40 - 2 = 38', '2 x 38 = 76', '400 + 76 = 476'],
    en: {
        text: 'A ticket costs 40 dollars. If you buy more than 10 tickets, every ticket after the first 10 is 5% cheaper. Tom buys 12 tickets. How much does he pay?',
        steps: ['The first 10 tickets', 'Cheaper tickets', '5% of 40 dollars', 'One cheaper ticket', 'The cheaper tickets together', 'All the tickets'],
        unit: 'dollars',
    },
    zh: {
        text: '一张票40元。如果买10张以上，第10张以后的每张便宜5%。汤姆买了12张票。他要付多少钱？',
        steps: ['前10张票', '便宜的票有几张', '40元的5%', '一张便宜票的价钱', '便宜的票一共', '所有的票'],
        unit: '元',
    },
    es: {
        text: 'Una entrada cuesta 40 euros. Si compras más de 10, cada entrada después de las 10 primeras es un 5% más barata. Tom compra 12 entradas. ¿Cuánto paga?',
        steps: ['Las 10 primeras entradas', 'Entradas más baratas', 'El 5% de 40 euros', 'Una entrada más barata', 'Las más baratas juntas', 'Todas las entradas'],
        unit: 'euros',
    },
    hi: {
        text: 'एक टिकट 40 रुपये का है। 10 से ज़्यादा टिकट लेने पर, पहले 10 के बाद हर टिकट 5% सस्ता है। टॉम 12 टिकट खरीदता है। वह कितने रुपये देता है?',
        steps: ['पहले 10 टिकट', 'सस्ते टिकट', '40 रुपये का 5%', 'एक सस्ता टिकट', 'सस्ते टिकट मिलाकर', 'सारे टिकट'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un bilet costă 40 de lei. Dacă iei mai mult de 10 bilete, fiecare bilet de după primele 10 este cu 5% mai ieftin. Tom cumpără 12 bilete. Câți lei plătește?',
        steps: ['Primele 10 bilete', 'Biletele mai ieftine', '5% din 40 de lei', 'Un bilet mai ieftin', 'Cele mai ieftine împreună', 'Toate biletele'],
        unit: 'lei',
    },
    de: {
        text: 'Eine Karte kostet 40 Euro. Wenn man mehr als 10 Karten kauft, ist jede Karte nach den ersten 10 um 5% billiger. Tom kauft 12 Karten. Wie viel bezahlt er?',
        steps: ['Die ersten 10 Karten', 'Billigere Karten', '5% von 40 Euro', 'Eine billigere Karte', 'Die billigeren Karten zusammen', 'Alle Karten'],
        unit: 'Euro',
    },
};
