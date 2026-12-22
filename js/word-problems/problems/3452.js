// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3452.
export default {
    sums: ['60 - 30 = 30', '60 - 10 = 50', '30 : 3 = 10', '30 - 10 = 20', '50 : 5 = 10', '50 - 10 = 40', '60 + 20 + 40 = 120'],
    en: {
        text: 'A shop buys 60 kg of beans. That is 30 kg more than the rice and 10 kg more than the sugar. On the way, 1/3 of the rice and 1/5 of the sugar fall out of the bags. How many kg of beans, rice and sugar are left in total?',
        steps: ['Rice at first', 'Sugar at first', 'Rice that is lost', 'Rice that is left', 'Sugar that is lost', 'Sugar that is left', 'Beans, rice and sugar together'],
        unit: 'kg',
    },
    zh: {
        text: '一家商店买了60千克豆子，比大米多30千克，比糖多10千克。路上，1/3的大米和1/5的糖从袋子里漏掉了。豆子、大米和糖一共还剩多少千克？',
        steps: ['原来的大米', '原来的糖', '漏掉的大米', '剩下的大米', '漏掉的糖', '剩下的糖', '豆子、大米和糖一共'],
        unit: '千克',
    },
    es: {
        text: 'Una tienda compra 60 kg de judías. Son 30 kg más que el arroz y 10 kg más que el azúcar. Por el camino se cae de las bolsas 1/3 del arroz y 1/5 del azúcar. ¿Cuántos kg de judías, arroz y azúcar quedan en total?',
        steps: ['Arroz al principio', 'Azúcar al principio', 'Arroz que se pierde', 'Arroz que queda', 'Azúcar que se pierde', 'Azúcar que queda', 'Judías, arroz y azúcar juntos'],
        unit: 'kg',
    },
    hi: {
        text: 'एक दुकान 60 किलो दाल खरीदती है। यह चावल से 30 किलो और चीनी से 10 किलो ज़्यादा है। रास्ते में 1/3 चावल और 1/5 चीनी बोरियों से गिर जाती है। दाल, चावल और चीनी मिलाकर कितने किलो बचे?',
        steps: ['शुरू में चावल', 'शुरू में चीनी', 'गिरा हुआ चावल', 'बचा हुआ चावल', 'गिरी हुई चीनी', 'बची हुई चीनी', 'दाल, चावल और चीनी मिलाकर'],
        unit: 'किलो',
    },
    ro: {
        text: 'Un magazin cumpără 60 kg de fasole. Sunt cu 30 kg mai mult decât orezul și cu 10 kg mai mult decât zahărul. Pe drum, 1/3 din orez și 1/5 din zahăr cad din saci. Câte kg de fasole, orez și zahăr rămân în total?',
        steps: ['Orezul la început', 'Zahărul la început', 'Orezul pierdut', 'Orezul rămas', 'Zahărul pierdut', 'Zahărul rămas', 'Fasolea, orezul și zahărul împreună'],
        unit: 'kg',
    },
    de: {
        text: 'Ein Laden kauft 60 kg Bohnen. Das sind 30 kg mehr als Reis und 10 kg mehr als Zucker. Unterwegs fallen 1/3 vom Reis und 1/5 vom Zucker aus den Säcken. Wie viele kg Bohnen, Reis und Zucker sind insgesamt übrig?',
        steps: ['Reis am Anfang', 'Zucker am Anfang', 'Verlorener Reis', 'Reis, der übrig ist', 'Verlorener Zucker', 'Zucker, der übrig ist', 'Bohnen, Reis und Zucker zusammen'],
        unit: 'kg',
    },
};
