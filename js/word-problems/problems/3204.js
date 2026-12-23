// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3204.
export default {
    sums: ['80 x 3 = 240', '50 : 5 x 3 = 30', '6000 : 80 = 75', '75 : 50 x 30 = 45', '240 x 45 = 10800'],
    en: {
        text: 'It costs 6000 dollars to transport 80 sacks of 50 kg each. The price depends on the weight. How much does it cost to transport 3 times as many sacks, if each sack weighs only 3/5 as much?',
        steps: ['Number of new sacks', 'Weight of a new sack', 'Price of one old sack', 'Price of one new sack', 'Price of all the new sacks'],
        unit: 'dollars',
    },
    zh: {
        text: '运80袋货物，每袋50千克，要花6000元。价钱按重量算。如果袋数是原来的3倍，而每袋的重量只有原来的3/5，运费是多少元？',
        steps: ['新的袋数', '新的一袋的重量', '原来一袋的运费', '新的一袋的运费', '所有新袋子的运费'],
        unit: '元',
    },
    es: {
        text: 'Transportar 80 sacos de 50 kg cada uno cuesta 6000 euros. El precio depende del peso. ¿Cuánto cuesta transportar el triple de sacos, si cada saco pesa solo 3/5 de lo que pesaba antes un saco?',
        steps: ['Número de sacos nuevos', 'Peso de un saco nuevo', 'Precio de un saco de antes', 'Precio de un saco nuevo', 'Precio de todos los sacos nuevos'],
        unit: 'euros',
    },
    hi: {
        text: '50-50 किलो की 80 बोरियाँ पहुँचाने में 6000 रुपये लगते हैं। दाम वज़न के हिसाब से है। अगर बोरियाँ 3 गुना हों, पर हर बोरी का वज़न पहले का केवल 3/5 हो, तो कितने रुपये लगेंगे?',
        steps: ['नई बोरियों की संख्या', 'नई बोरी का वज़न', 'पुरानी एक बोरी का दाम', 'नई एक बोरी का दाम', 'सारी नई बोरियों का दाम'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Transportul a 80 de saci de câte 50 kg costă 6000 de lei. Prețul depinde de greutate. Cât costă să transporți de 3 ori mai mulți saci, dacă fiecare sac cântărește doar 3/5 din cât cântărea un sac înainte?',
        steps: ['Numărul de saci noi', 'Greutatea unui sac nou', 'Prețul pentru un sac vechi', 'Prețul pentru un sac nou', 'Prețul pentru toți sacii noi'],
        unit: 'lei',
    },
    de: {
        text: 'Es kostet 6000 Euro, 80 Säcke mit je 50 kg zu transportieren. Der Preis hängt vom Gewicht ab. Wie viel kostet es, 3-mal so viele Säcke zu transportieren, wenn jeder Sack nur 3/5 so viel wiegt?',
        steps: ['Anzahl der neuen Säcke', 'Gewicht eines neuen Sacks', 'Preis für einen alten Sack', 'Preis für einen neuen Sack', 'Preis für alle neuen Säcke'],
        unit: 'Euro',
    },
};
