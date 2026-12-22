// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1733.
export default {
    sums: ['3 x 10 = 30', '3 x 2 = 6', '2 x 2 = 4', '2 + 6 + 2 + 4 = 14', '30 - 14 = 16'],
    en: {
        text: 'Eva has 3 boxes of ice cream with 10 scoops each. Tom eats 2 scoops. Then 3 other boys eat 2 scoops each. Mia eats 2 scoops, and Ana eats twice as many as Mia. How many scoops are left?',
        steps: ['All the scoops', 'Scoops for the 3 boys', 'Scoops for Ana', 'Scoops they eat in total', 'Scoops that are left'],
        unit: 'scoops',
    },
    zh: {
        text: '伊娃有3盒冰淇淋，每盒10个球。汤姆吃了2个球，另外3个男孩每人吃了2个球，米娅吃了2个球，安娜吃的是米娅的两倍。还剩多少个球？',
        steps: ['所有的球', '3个男孩吃的球', '安娜吃的球', '一共吃掉的球', '剩下的球'],
        unit: '个冰淇淋球',
    },
    es: {
        text: 'Eva tiene 3 cajas de helado de 10 bolas cada una. Tom come 2 bolas. Otros 3 niños comen 2 bolas cada uno. Mia come 2 bolas y Ana come el doble que Mia. ¿Cuántas bolas quedan?',
        steps: ['Todas las bolas', 'Bolas de los 3 niños', 'Bolas de Ana', 'Bolas que comen en total', 'Bolas que quedan'],
        unit: 'bolas',
    },
    hi: {
        text: 'ईवा के पास आइसक्रीम के 3 डिब्बे हैं और हर डिब्बे में 10 स्कूप हैं। टॉम 2 स्कूप खाता है। दूसरे 3 लड़के 2-2 स्कूप खाते हैं। मिया 2 स्कूप खाती है और आना मिया से दुगुने खाती है। कितने स्कूप बचे?',
        steps: ['सारे स्कूप', '3 लड़कों के स्कूप', 'आना के स्कूप', 'कुल खाए हुए स्कूप', 'बचे हुए स्कूप'],
        unit: 'स्कूप',
    },
    ro: {
        text: 'Eva are 3 cutii de înghețată cu câte 10 cupe. Tom mănâncă 2 cupe. Alți 3 băieți mănâncă câte 2 cupe. Mia mănâncă 2 cupe, iar Ana mănâncă de două ori mai multe decât Mia. Câte cupe rămân?',
        steps: ['Toate cupele', 'Cupele celor 3 băieți', 'Cupele Anei', 'Cupele mâncate în total', 'Cupele rămase'],
        unit: 'cupe',
    },
    de: {
        text: 'Eva hat 3 Packungen Eis mit je 10 Kugeln. Tom isst 2 Kugeln. Dann essen 3 andere Jungen je 2 Kugeln. Mia isst 2 Kugeln, und Ana isst doppelt so viele wie Mia. Wie viele Kugeln sind übrig?',
        steps: ['Alle Kugeln', 'Kugeln für die 3 Jungen', 'Kugeln für Ana', 'Kugeln, die sie insgesamt essen', 'Kugeln, die übrig sind'],
        unit: 'Kugeln',
    },
};
