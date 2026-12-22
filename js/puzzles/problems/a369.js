// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 369. Public domain.
export default {
    answer: 12,
    en: {
        text: 'A shop sells tea in 1-kilo bags at 30, 27 and 21 dollars a kilo. A customer wants 20 kilos mixed from all three teas, costing 28.5 dollars a kilo on average. Only whole bags may be used, and the shop wants as little of the best tea as possible. How many kilos of the 30-dollar tea go in?',
        unit: 'kilos',
        steps: [
            '20 kilos at 28.5 cost 570 dollars. Call the kilos A, B and C: A + B + C = 20.',
            '30A + 27B + 21C = 570. Take 21 x 20 = 420 away: 9A + 6B = 150, so 3A + 2B = 50.',
            'A must be even: A = 16, B = 1; A = 14, B = 4; A = 12, B = 7 (then C = 1). A smaller A leaves no room for C.',
            '12 kilos.',
        ],
    },
    zh: {
        text: '一家店卖茶叶，1公斤一袋，每公斤30元、27元和21元。一位顾客要20公斤，由三种茶混合，平均每公斤28.5元。只能用整袋，店家想尽量少用最好的茶。要放多少公斤30元的茶？',
        unit: '公斤',
        steps: [
            '20公斤每公斤28.5元，共570元。设三种茶分别 A、B、C 公斤：A + B + C = 20。',
            '30A + 27B + 21C = 570。减去 21 x 20 = 420：9A + 6B = 150，所以 3A + 2B = 50。',
            'A 必须是偶数：A = 16，B = 1；A = 14，B = 4；A = 12，B = 7（C = 1）。A 再小，C 就没地方了。',
            '12公斤。',
        ],
    },
    es: {
        text: 'Una tienda vende té en bolsas de 1 kilo a 30, 27 y 21 euros el kilo. Una clienta quiere 20 kilos mezclados de los tres tés, a 28,5 euros el kilo de media. Solo se pueden usar bolsas enteras, y la tienda quiere poner el menor té bueno posible. ¿Cuántos kilos del té de 30 euros van?',
        unit: 'kilos',
        steps: [
            '20 kilos a 28,5 cuestan 570 euros. Llama A, B y C a los kilos: A + B + C = 20.',
            '30A + 27B + 21C = 570. Quita 21 x 20 = 420: 9A + 6B = 150, así que 3A + 2B = 50.',
            'A tiene que ser par: A = 16, B = 1; A = 14, B = 4; A = 12, B = 7 (y C = 1). Un A menor no deja sitio para C.',
            '12 kilos.',
        ],
    },
    hi: {
        text: 'एक दुकान 1 किलो की थैलियों में चाय बेचती है, 30, 27 और 21 रुपये किलो। एक ग्राहक को तीनों चायों को मिलाकर 20 किलो चाहिए, औसत 28.5 रुपये किलो। सिर्फ़ पूरी थैलियाँ इस्तेमाल हो सकती हैं, और दुकान सबसे अच्छी चाय जितनी कम हो सके डालना चाहती है। 30 रुपये वाली चाय कितने किलो जाएगी?',
        unit: 'किलो',
        steps: [
            '28.5 के भाव से 20 किलो 570 रुपये के हैं। किलो को A, B और C कहो: A + B + C = 20।',
            '30A + 27B + 21C = 570। 21 x 20 = 420 घटाओ: 9A + 6B = 150, तो 3A + 2B = 50।',
            'A सम होना चाहिए: A = 16, B = 1; A = 14, B = 4; A = 12, B = 7 (तब C = 1)। छोटे A से C के लिए जगह नहीं बचती।',
            '12 किलो।',
        ],
    },
    ro: {
        text: 'Un magazin vinde ceai în pungi de 1 kilogram, cu 30, 27 și 21 de lei kilogramul. O clientă vrea 20 de kilograme amestecate din toate trei, la 28,5 lei kilogramul în medie. Se pot folosi doar pungi întregi, iar magazinul vrea cât mai puțin din ceaiul cel mai bun. Câte kilograme din ceaiul de 30 de lei intră?',
        unit: 'kilograme',
        steps: [
            '20 de kilograme cu 28,5 costă 570 de lei. Numește kilogramele A, B și C: A + B + C = 20.',
            '30A + 27B + 21C = 570. Scade 21 x 20 = 420: 9A + 6B = 150, deci 3A + 2B = 50.',
            'A trebuie să fie par: A = 16, B = 1; A = 14, B = 4; A = 12, B = 7 (și C = 1). Un A mai mic nu lasă loc pentru C.',
            '12 kilograme.',
        ],
    },
    de: {
        text: 'Ein Laden verkauft Tee in 1-Kilo-Beuteln zu 30, 27 und 21 Euro das Kilo. Eine Kundin möchte 20 Kilo, aus allen drei Tees gemischt, im Schnitt zu 28,5 Euro das Kilo. Es dürfen nur ganze Beutel verwendet werden, und der Laden will so wenig vom besten Tee wie möglich nehmen. Wie viele Kilo vom 30-Euro-Tee kommen hinein?',
        unit: 'Kilo',
        steps: [
            '20 Kilo zu 28,5 kosten 570 Euro. Nenne die Kilos A, B und C: A + B + C = 20.',
            '30A + 27B + 21C = 570. Zieh 21 x 20 = 420 ab: 9A + 6B = 150, also 3A + 2B = 50.',
            'A muss gerade sein: A = 16, B = 1; A = 14, B = 4; A = 12, B = 7 (und C = 1). Ein kleineres A lässt keinen Platz für C.',
            '12 Kilo.',
        ],
    },
};
