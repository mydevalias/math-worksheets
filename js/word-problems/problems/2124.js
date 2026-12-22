// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2124.
export default {
    sums: ['5 x 5 = 25', '10 x 5 = 50', '3 x 5 = 15', '25 + 50 + 15 = 90', '200 - 90 = 110', '110 : 10 = 11'],
    en: {
        text: 'A teacher has 200 dollars. The teacher buys 5 packs of crayons, 10 books and 3 calculators. Each of these costs 5 dollars. With the rest the teacher buys bags for 10 dollars each. How many bags can the teacher buy?',
        steps: ['The crayons', 'The books', 'The calculators', 'These three together', 'Money that is left', '10 dollars for one bag'],
        unit: 'bags',
    },
    zh: {
        text: '老师有200元。老师买了5盒蜡笔、10本书和3个计算器，每样都是5元一件。剩下的钱用来买书包，每个10元。老师能买多少个书包？',
        steps: ['蜡笔的钱', '书的钱', '计算器的钱', '这三样一共', '剩下的钱', '一个书包10元'],
        unit: '个书包',
    },
    es: {
        text: 'Un maestro tiene 200 euros. Compra 5 cajas de ceras, 10 libros y 3 calculadoras. Cada cosa cuesta 5 euros. Con el resto compra mochilas de 10 euros cada una. ¿Cuántas mochilas puede comprar?',
        steps: ['Las ceras', 'Los libros', 'Las calculadoras', 'Las tres cosas juntas', 'Dinero que queda', '10 euros por mochila'],
        unit: 'mochilas',
    },
    hi: {
        text: 'एक शिक्षक के पास 200 रुपये हैं। वे रंगों के 5 डिब्बे, 10 किताबें और 3 कैलकुलेटर खरीदते हैं। हर चीज़ 5 रुपये की है। बाकी रुपयों से वे 10-10 रुपये के बस्ते खरीदते हैं। वे कितने बस्ते खरीद सकते हैं?',
        steps: ['रंगों का दाम', 'किताबों का दाम', 'कैलकुलेटरों का दाम', 'तीनों मिलाकर', 'बचे हुए रुपये', 'एक बस्ता 10 रुपये का'],
        unit: 'बस्ते',
    },
    ro: {
        text: 'O învățătoare are 200 de lei. Cumpără 5 cutii de creioane colorate, 10 cărți și 3 calculatoare de buzunar. Fiecare costă 5 lei. Cu restul cumpără ghiozdane de câte 10 lei. Câte ghiozdane poate cumpăra?',
        steps: ['Creioanele colorate', 'Cărțile', 'Calculatoarele', 'Acestea trei împreună', 'Banii rămași', '10 lei pentru un ghiozdan'],
        unit: 'ghiozdane',
    },
    de: {
        text: 'Eine Lehrerin hat 200 Euro. Sie kauft 5 Packungen Wachsstifte, 10 Bücher und 3 Taschenrechner. Jedes davon kostet 5 Euro. Für den Rest kauft sie Taschen für je 10 Euro. Wie viele Taschen kann sie kaufen?',
        steps: ['Die Wachsstifte', 'Die Bücher', 'Die Taschenrechner', 'Diese drei zusammen', 'Geld, das übrig ist', '10 Euro für eine Tasche'],
        unit: 'Taschen',
    },
};
