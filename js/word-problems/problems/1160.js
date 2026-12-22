// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1160.
export default {
    sums: ['200 x 30 : 100 = 60', '200 - 60 = 140', '2 x 80 = 160', '140 + 160 = 300', '300 x 5 : 100 = 15', '300 - 15 = 285'],
    en: {
        text: 'Tom buys shoes that cost 200 dollars, but they are 30% off. He also buys 2 shirts for 80 dollars each. At the till he gets another 5% off everything. How much does he pay?',
        steps: ['30% of the price of the shoes', 'Price of the shoes now', 'The shirts', 'Shoes and shirts together', '5% of this', 'What he pays'],
        unit: 'dollars',
    },
    zh: {
        text: '汤姆买了一双原价200元的鞋，便宜30%。他还买了2件衬衫，每件80元。付款时，所有东西又便宜5%。他付了多少钱？',
        steps: ['鞋子价钱的30%', '鞋子现在的价钱', '衬衫的钱', '鞋子和衬衫一共', '其中的5%', '他付的钱'],
        unit: '元',
    },
    es: {
        text: 'Tom compra unos zapatos de 200 euros, con un 30% de descuento. También compra 2 camisas a 80 euros cada una. En la caja le hacen otro 5% de descuento en todo. ¿Cuánto paga?',
        steps: ['El 30% del precio de los zapatos', 'Precio de los zapatos ahora', 'Las camisas', 'Zapatos y camisas juntos', 'El 5% de eso', 'Lo que paga'],
        unit: 'euros',
    },
    hi: {
        text: 'टॉम 200 रुपये के जूते खरीदता है, जिन पर 30% की छूट है। वह 80-80 रुपये की 2 कमीज़ें भी खरीदता है। पैसे देते समय उसे पूरी खरीद पर 5% की छूट और मिलती है। वह कितने रुपये देता है?',
        steps: ['जूतों के दाम का 30%', 'जूतों का नया दाम', 'कमीज़ों का दाम', 'जूते और कमीज़ें मिलाकर', 'इसका 5%', 'वह इतने रुपये देता है'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Tom cumpără pantofi de 200 de lei, cu reducere de 30%. Mai cumpără 2 cămăși cu câte 80 de lei. La casă primește încă o reducere de 5% la toate. Câți lei plătește?',
        steps: ['30% din prețul pantofilor', 'Prețul pantofilor acum', 'Cămășile', 'Pantofii și cămășile împreună', '5% din această sumă', 'Cât plătește'],
        unit: 'lei',
    },
    de: {
        text: 'Tom kauft Schuhe für 200 Euro, aber sie sind 30% billiger. Er kauft auch 2 Hemden für je 80 Euro. An der Kasse bekommt er noch 5% Rabatt auf alles. Wie viel bezahlt er?',
        steps: ['30% vom Preis der Schuhe', 'Preis der Schuhe jetzt', 'Die Hemden', 'Schuhe und Hemden zusammen', '5% davon', 'Was er bezahlt'],
        unit: 'Euro',
    },
};
