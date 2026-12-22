// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 488.
export default {
    sums: ['6 x 3 = 18', '6 x 12 = 72', '72 : 4 = 18', '18 x 5 = 90', '90 - 18 = 72'],
    en: {
        text: 'Max buys 6 pineapples for 3 dollars each. He cuts each pineapple into 12 rings. He sells the rings in bags of 4, and each bag costs 5 dollars. He sells them all. How much more money does he get than he paid?',
        steps: ['What he paid', 'All the rings', 'Bags of rings', 'Money for the bags', 'The difference'],
        unit: 'dollars',
    },
    zh: {
        text: '马克斯买了6个菠萝，每个3元。他把每个菠萝切成12片，每4片装一袋，每袋卖5元，全部卖完。他赚了多少钱？',
        steps: ['买菠萝花的钱', '一共多少片', '一共多少袋', '卖出的钱', '相差多少'],
        unit: '元',
    },
    es: {
        text: 'Max compra 6 piñas a 3 euros cada una. Corta cada piña en 12 rodajas. Vende las rodajas en bolsas de 4, y cada bolsa cuesta 5 euros. Las vende todas. ¿Cuánto dinero gana, quitando lo que pagó?',
        steps: ['Lo que pagó', 'Todas las rodajas', 'Bolsas de rodajas', 'Dinero por las bolsas', 'La diferencia'],
        unit: 'euros',
    },
    hi: {
        text: 'मैक्स 3-3 रुपये के 6 अनानास खरीदता है। वह हर अनानास के 12 टुकड़े करता है। वह 4-4 टुकड़ों के पैकेट बनाता है और हर पैकेट 5 रुपये में बेचता है। सारे पैकेट बिक जाते हैं। उसे कितने रुपये का फ़ायदा होता है?',
        steps: ['उसने इतने रुपये दिए', 'सारे टुकड़े', 'टुकड़ों के पैकेट', 'पैकेटों के रुपये', 'दोनों का अंतर'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Max cumpără 6 ananași cu câte 3 lei. Taie fiecare ananas în 12 felii. Vinde feliile în pungi de câte 4, iar o pungă costă 5 lei. Le vinde pe toate. Cu câți lei primește mai mult decât a plătit?',
        steps: ['Cât a plătit', 'Toate feliile', 'Pungile cu felii', 'Banii pe pungi', 'Diferența'],
        unit: 'lei',
    },
    de: {
        text: 'Max kauft 6 Ananas für je 3 Euro. Er schneidet jede Ananas in 12 Ringe. Er verkauft die Ringe in Tüten zu je 4, und jede Tüte kostet 5 Euro. Er verkauft alle. Wie viel Geld bekommt er mehr, als er bezahlt hat?',
        steps: ['Was er bezahlt hat', 'Alle Ringe', 'Tüten mit Ringen', 'Geld für die Tüten', 'Der Unterschied'],
        unit: 'Euro',
    },
};
