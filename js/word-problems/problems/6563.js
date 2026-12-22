// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6563.
export default {
    sums: ['4 x 75 : 100 = 3', '4 + 3 = 7', '2 x 7 = 14', '2 x 4 = 8', '14 + 8 = 22'],
    en: {
        text: 'A bag of nuts costs 4 dollars. A bag of raisins costs 75% more. Max buys 2 bags of nuts and 2 bags of raisins. How much does he pay?',
        steps: ['75% of the price of nuts', 'One bag of raisins', '2 bags of raisins', '2 bags of nuts', 'Everything together'],
        unit: 'dollars',
    },
    zh: {
        text: '一袋坚果4元，一袋葡萄干比它贵75%。马克斯买了2袋坚果和2袋葡萄干。他付了多少钱？',
        steps: ['坚果价钱的75%', '一袋葡萄干', '2袋葡萄干', '2袋坚果', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'Una bolsa de nueces cuesta 4 euros. Una de pasas cuesta un 75% más. Max compra 2 bolsas de nueces y 2 de pasas. ¿Cuánto paga?',
        steps: ['El 75% del precio de las nueces', 'Una bolsa de pasas', '2 bolsas de pasas', '2 bolsas de nueces', 'Todo junto'],
        unit: 'euros',
    },
    hi: {
        text: 'मूँगफली का एक पैकेट 4 रुपये का है। किशमिश का पैकेट उससे 75% महँगा है। मैक्स मूँगफली के 2 और किशमिश के 2 पैकेट खरीदता है। वह कितने रुपये देता है?',
        steps: ['मूँगफली के दाम का 75%', 'किशमिश का एक पैकेट', 'किशमिश के 2 पैकेट', 'मूँगफली के 2 पैकेट', 'सब मिलाकर'],
        unit: 'रुपये',
    },
    ro: {
        text: 'O pungă de nuci costă 4 lei. O pungă de stafide costă cu 75% mai mult. Max cumpără 2 pungi de nuci și 2 pungi de stafide. Câți lei plătește?',
        steps: ['75% din prețul nucilor', 'O pungă de stafide', '2 pungi de stafide', '2 pungi de nuci', 'Totul împreună'],
        unit: 'lei',
    },
    de: {
        text: 'Eine Tüte Nüsse kostet 4 Euro. Eine Tüte Rosinen kostet 75% mehr. Max kauft 2 Tüten Nüsse und 2 Tüten Rosinen. Wie viel bezahlt er?',
        steps: ['75% vom Preis der Nüsse', 'Eine Tüte Rosinen', '2 Tüten Rosinen', '2 Tüten Nüsse', 'Alles zusammen'],
        unit: 'Euro',
    },
};
