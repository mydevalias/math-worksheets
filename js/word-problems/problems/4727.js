// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4727.
export default {
    sums: ['7 x 3 = 21', '21 x 3 = 63', '7 + 21 + 63 = 91'],
    en: {
        text: 'A shop sells 7 books on Tuesday. On Wednesday it sells 3 times as many as on Tuesday. On Thursday it sells 3 times as many as on Wednesday. How many books does it sell in these days?',
        steps: ['Books on Wednesday', 'Books on Thursday', 'All the days together'],
        unit: 'books',
    },
    zh: {
        text: '书店星期二卖出7本书，星期三卖出的是星期二的3倍，星期四卖出的是星期三的3倍。这几天一共卖出多少本书？',
        steps: ['星期三卖的', '星期四卖的', '几天一共'],
        unit: '本书',
    },
    es: {
        text: 'Una tienda vende 7 libros el martes. El miércoles vende 3 veces más que el martes. El jueves vende 3 veces más que el miércoles. ¿Cuántos libros vende en estos días?',
        steps: ['Libros del miércoles', 'Libros del jueves', 'Todos los días juntos'],
        unit: 'libros',
    },
    hi: {
        text: 'एक दुकान मंगलवार को 7 किताबें बेचती है। बुधवार को वह मंगलवार की 3 गुना बेचती है। गुरुवार को वह बुधवार की 3 गुना बेचती है। इन दिनों में कुल कितनी किताबें बिकती हैं?',
        steps: ['बुधवार की किताबें', 'गुरुवार की किताबें', 'सब दिन मिलाकर'],
        unit: 'किताबें',
    },
    ro: {
        text: 'Un magazin vinde 7 cărți marți. Miercuri vinde de 3 ori mai multe decât marți. Joi vinde de 3 ori mai multe decât miercuri. Câte cărți vinde în aceste zile?',
        steps: ['Cărțile de miercuri', 'Cărțile de joi', 'Toate zilele împreună'],
        unit: 'cărți',
    },
    de: {
        text: 'Ein Laden verkauft am Dienstag 7 Bücher. Am Mittwoch verkauft er 3-mal so viele wie am Dienstag. Am Donnerstag verkauft er 3-mal so viele wie am Mittwoch. Wie viele Bücher verkauft er an diesen Tagen?',
        steps: ['Bücher am Mittwoch', 'Bücher am Donnerstag', 'Alle Tage zusammen'],
        unit: 'Bücher',
    },
};
