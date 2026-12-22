// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1537.
export default {
    sums: ['5 x 80 : 100 = 4', '4 x 50 : 100 = 2', '4 x 5 = 20', '2 x 4 = 8', '4 x 2 = 8', '20 + 8 + 8 = 36'],
    en: {
        text: 'A cinema ticket costs 5 dollars. Popcorn costs 80% of the price of a ticket. A drink costs 50% of the price of popcorn. A family buys 4 tickets, 2 bags of popcorn and 4 drinks. How much do they pay?',
        steps: ['Price of popcorn', 'Price of a drink', 'The tickets', 'The popcorn', 'The drinks', 'Everything together'],
        unit: 'dollars',
    },
    zh: {
        text: '一张电影票5元，爆米花的价钱是电影票的80%，一杯饮料的价钱是爆米花的50%。一家人买了4张票、2袋爆米花和4杯饮料。他们一共付了多少钱？',
        steps: ['一袋爆米花的价钱', '一杯饮料的价钱', '票的钱', '爆米花的钱', '饮料的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'Una entrada de cine cuesta 5 euros. Las palomitas cuestan el 80% de una entrada. Una bebida cuesta el 50% de las palomitas. Una familia compra 4 entradas, 2 bolsas de palomitas y 4 bebidas. ¿Cuánto paga?',
        steps: ['Precio de las palomitas', 'Precio de una bebida', 'Las entradas', 'Las palomitas', 'Las bebidas', 'Todo junto'],
        unit: 'euros',
    },
    hi: {
        text: 'सिनेमा का एक टिकट 5 रुपये का है। पॉपकॉर्न का दाम टिकट के दाम का 80% है। शरबत का दाम पॉपकॉर्न के दाम का 50% है। एक परिवार 4 टिकट, 2 पॉपकॉर्न और 4 शरबत खरीदता है। वे कितने रुपये देते हैं?',
        steps: ['पॉपकॉर्न का दाम', 'शरबत का दाम', 'टिकटों के रुपये', 'पॉपकॉर्न के रुपये', 'शरबत के रुपये', 'सब मिलाकर'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un bilet la cinema costă 5 lei. Floricelele costă 80% din prețul unui bilet. O băutură costă 50% din prețul floricelelor. O familie cumpără 4 bilete, 2 pungi de floricele și 4 băuturi. Câți lei plătește?',
        steps: ['Prețul floricelelor', 'Prețul unei băuturi', 'Biletele', 'Floricelele', 'Băuturile', 'Totul împreună'],
        unit: 'lei',
    },
    de: {
        text: 'Eine Kinokarte kostet 5 Euro. Popcorn kostet 80% vom Preis einer Karte. Ein Getränk kostet 50% vom Preis des Popcorns. Eine Familie kauft 4 Karten, 2 Tüten Popcorn und 4 Getränke. Wie viel bezahlt sie?',
        steps: ['Preis für Popcorn', 'Preis für ein Getränk', 'Die Karten', 'Das Popcorn', 'Die Getränke', 'Alles zusammen'],
        unit: 'Euro',
    },
};
