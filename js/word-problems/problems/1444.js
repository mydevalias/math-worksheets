// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1444.
export default {
    sums: ['125 x 20 : 100 = 25', '125 - 25 = 100', '100 - 10 = 90', '90 x 10 : 100 = 9', '90 - 9 = 81', '125 - 81 = 44'],
    en: {
        text: 'A coat costs 125 dollars. Today it is 20% off. Sam also has a coupon that takes off 10 dollars more. At the till he gets another 10% off the price that is left. How much does Sam save in total?',
        steps: ['20% of the price', 'Price after the first discount', 'Price after the coupon', '10% of this price', 'What Sam pays', 'What Sam saves'],
        unit: 'dollars',
    },
    zh: {
        text: '一件大衣原价125元，今天便宜20%。萨姆还有一张优惠券，可以再减10元。付款时，剩下的价钱又便宜10%。萨姆一共省了多少钱？',
        steps: ['原价的20%', '第一次打折后的价钱', '用优惠券后的价钱', '这个价钱的10%', '萨姆付的钱', '萨姆省的钱'],
        unit: '元',
    },
    es: {
        text: 'Un abrigo cuesta 125 euros. Hoy tiene un 20% de descuento. Sam tiene además un cupón que quita 10 euros más. En la caja le hacen otro 10% de descuento sobre el precio que queda. ¿Cuánto ahorra Sam en total?',
        steps: ['El 20% del precio', 'Precio tras el primer descuento', 'Precio tras el cupón', 'El 10% de ese precio', 'Lo que paga Sam', 'Lo que ahorra Sam'],
        unit: 'euros',
    },
    hi: {
        text: 'एक कोट 125 रुपये का है। आज उस पर 20% की छूट है। सैम के पास एक कूपन भी है, जिससे 10 रुपये और कम होते हैं। पैसे देते समय बचे हुए दाम पर 10% की छूट और मिलती है। सैम के कुल कितने रुपये बचते हैं?',
        steps: ['दाम का 20%', 'पहली छूट के बाद दाम', 'कूपन के बाद दाम', 'इस दाम का 10%', 'सैम इतने रुपये देता है', 'सैम के इतने रुपये बचते हैं'],
        unit: 'रुपये',
    },
    ro: {
        text: 'O haină costă 125 de lei. Azi are reducere de 20%. Sam mai are și un cupon care scade încă 10 lei. La casă primește încă o reducere de 10% din prețul rămas. Câți lei economisește Sam în total?',
        steps: ['20% din preț', 'Prețul după prima reducere', 'Prețul după cupon', '10% din acest preț', 'Cât plătește Sam', 'Cât economisește Sam'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Mantel kostet 125 Euro. Heute ist er 20% billiger. Sam hat auch einen Gutschein, der noch 10 Euro abzieht. An der Kasse bekommt er noch 10% Rabatt auf den Preis, der übrig ist. Wie viel spart Sam insgesamt?',
        steps: ['20% vom Preis', 'Preis nach dem ersten Rabatt', 'Preis nach dem Gutschein', '10% von diesem Preis', 'Was Sam bezahlt', 'Was Sam spart'],
        unit: 'Euro',
    },
};
