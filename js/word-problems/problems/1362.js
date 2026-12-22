// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1362.
export default {
    sums: ['8 x 4 = 32', '6 x 5 = 30', '32 + 30 = 62', '62 + 70 = 132'],
    en: {
        text: 'Emma buys 8 hamburgers for 4 dollars each and 6 milkshakes for 5 dollars each. Then she has 70 dollars left. How much money did she have at first?',
        steps: ['Money for the hamburgers', 'Money for the milkshakes', 'All the money she spent', 'Add the money that is left'],
        unit: 'dollars',
    },
    zh: {
        text: '艾玛买了8个汉堡，每个4元，又买了6杯奶昔，每杯5元。她还剩70元。她原来有多少钱？',
        steps: ['汉堡的钱', '奶昔的钱', '一共花掉的钱', '加上剩下的钱'],
        unit: '元',
    },
    es: {
        text: 'Emma compra 8 hamburguesas a 4 euros cada una y 6 batidos a 5 euros cada uno. Después le quedan 70 euros. ¿Cuánto dinero tenía al principio?',
        steps: ['Dinero de las hamburguesas', 'Dinero de los batidos', 'Todo lo que gastó', 'Suma lo que le queda'],
        unit: 'euros',
    },
    hi: {
        text: 'एमा 4-4 रुपये के 8 समोसे और 5-5 रुपये के 6 शरबत खरीदती है। उसके पास 70 रुपये बचते हैं। शुरू में उसके पास कितने रुपये थे?',
        steps: ['समोसों के रुपये', 'शरबत के रुपये', 'कुल खर्च', 'बचे हुए रुपये जोड़ो'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Emma cumpără 8 hamburgeri cu câte 4 lei și 6 milkshake-uri cu câte 5 lei. Îi rămân 70 de lei. Câți lei a avut la început?',
        steps: ['Banii pe hamburgeri', 'Banii pe milkshake-uri', 'Toți banii cheltuiți', 'Adună banii rămași'],
        unit: 'lei',
    },
    de: {
        text: 'Emma kauft 8 Hamburger für je 4 Euro und 6 Milchshakes für je 5 Euro. Dann hat sie noch 70 Euro. Wie viel Geld hatte sie am Anfang?',
        steps: ['Geld für die Hamburger', 'Geld für die Milchshakes', 'Das ganze ausgegebene Geld', 'Das übrige Geld dazu'],
        unit: 'Euro',
    },
};
