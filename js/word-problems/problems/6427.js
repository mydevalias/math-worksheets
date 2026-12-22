// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6427.
export default {
    sums: ['60 x 2 = 120', '2 x 120 = 240', '60 + 240 = 300', '800 - 300 = 500', '500 : 50 = 10'],
    en: {
        text: 'A big fish in an aquarium needs 800 grams of food a day. In the morning it gets one bag of 60 grams and 2 bags that are twice as heavy. All the other bags have 50 grams. How many of these bags does it still need?',
        steps: ['One heavier bag', '2 heavier bags', 'Food in the morning', 'Food it still needs', '50 grams in one bag'],
        unit: 'bags',
    },
    zh: {
        text: '水族馆里的一条大鱼每天要吃800克食物。早上它吃了一袋60克的，又吃了2袋重量是它两倍的。其余的每袋50克。它还需要多少袋50克的？',
        steps: ['重一些的一袋', '2袋重一些的', '早上吃的食物', '还需要的食物', '一袋50克'],
        unit: '袋',
    },
    es: {
        text: 'Un pez grande de un acuario necesita 800 gramos de comida al día. Por la mañana recibe una bolsa de 60 gramos y 2 bolsas que pesan el doble. Las demás bolsas tienen 50 gramos. ¿Cuántas de esas bolsas necesita todavía?',
        steps: ['Una bolsa más pesada', '2 bolsas más pesadas', 'Comida de la mañana', 'Comida que falta', '50 gramos en una bolsa'],
        unit: 'bolsas',
    },
    hi: {
        text: 'मछलीघर की एक बड़ी मछली को दिन में 800 ग्राम खाना चाहिए। सुबह उसे 60 ग्राम का एक पैकेट और इससे दुगुने भारी 2 पैकेट मिलते हैं। बाकी पैकेट 50-50 ग्राम के हैं। उसे ऐसे और कितने पैकेट चाहिए?',
        steps: ['एक भारी पैकेट', '2 भारी पैकेट', 'सुबह का खाना', 'इतना खाना और चाहिए', 'एक पैकेट में 50 ग्राम'],
        unit: 'पैकेट',
    },
    ro: {
        text: 'Un pește mare dintr-un acvariu are nevoie de 800 de grame de hrană pe zi. Dimineața primește o pungă de 60 de grame și 2 pungi de două ori mai grele. Toate celelalte pungi au 50 de grame. De câte astfel de pungi mai are nevoie?',
        steps: ['O pungă mai grea', '2 pungi mai grele', 'Hrana de dimineață', 'Hrana care lipsește', '50 de grame într-o pungă'],
        unit: 'pungi',
    },
    de: {
        text: 'Ein großer Fisch im Aquarium braucht 800 Gramm Futter am Tag. Am Morgen bekommt er einen Beutel mit 60 Gramm und 2 Beutel, die doppelt so schwer sind. Alle anderen Beutel haben 50 Gramm. Wie viele von diesen Beuteln braucht er noch?',
        steps: ['Ein schwererer Beutel', '2 schwerere Beutel', 'Futter am Morgen', 'Futter, das er noch braucht', '50 Gramm in einem Beutel'],
        unit: 'Beutel',
    },
};
