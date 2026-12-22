// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5525.
export default {
    sums: ['3 + 5 = 8', '8 x 10 = 80', '2 + 4 = 6', '6 x 20 = 120', '80 + 120 = 200'],
    en: {
        text: 'Sam gets 10 dollars to repair a phone and 20 dollars to repair a computer. He repairs 3 phones on Monday, 5 phones on Tuesday, 2 computers on Wednesday and 4 computers on Thursday. How much money does he get in total?',
        steps: ['All the phones', 'Money for the phones', 'All the computers', 'Money for the computers', 'All the money'],
        unit: 'dollars',
    },
    zh: {
        text: '萨姆修一部手机得10元，修一台电脑得20元。星期一他修了3部手机，星期二5部手机，星期三2台电脑，星期四4台电脑。他一共得多少钱？',
        steps: ['所有的手机', '修手机的钱', '所有的电脑', '修电脑的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'Sam recibe 10 euros por arreglar un teléfono y 20 euros por arreglar un ordenador. Arregla 3 teléfonos el lunes, 5 teléfonos el martes, 2 ordenadores el miércoles y 4 ordenadores el jueves. ¿Cuánto dinero recibe en total?',
        steps: ['Todos los teléfonos', 'Dinero por los teléfonos', 'Todos los ordenadores', 'Dinero por los ordenadores', 'Todo el dinero'],
        unit: 'euros',
    },
    hi: {
        text: 'सैम को फ़ोन ठीक करने के 10 रुपये और कंप्यूटर ठीक करने के 20 रुपये मिलते हैं। वह सोमवार को 3 फ़ोन, मंगलवार को 5 फ़ोन, बुधवार को 2 कंप्यूटर और गुरुवार को 4 कंप्यूटर ठीक करता है। उसे कुल कितने रुपये मिलते हैं?',
        steps: ['सारे फ़ोन', 'फ़ोन के रुपये', 'सारे कंप्यूटर', 'कंप्यूटर के रुपये', 'सारे रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Sam primește 10 lei ca să repare un telefon și 20 de lei ca să repare un calculator. Repară 3 telefoane luni, 5 telefoane marți, 2 calculatoare miercuri și 4 calculatoare joi. Câți lei primește în total?',
        steps: ['Toate telefoanele', 'Banii pe telefoane', 'Toate calculatoarele', 'Banii pe calculatoare', 'Toți banii'],
        unit: 'lei',
    },
    de: {
        text: 'Sam bekommt 10 Euro, wenn er ein Handy repariert, und 20 Euro, wenn er einen Computer repariert. Er repariert am Montag 3 Handys, am Dienstag 5 Handys, am Mittwoch 2 Computer und am Donnerstag 4 Computer. Wie viel Geld bekommt er insgesamt?',
        steps: ['Alle Handys', 'Geld für die Handys', 'Alle Computer', 'Geld für die Computer', 'Das ganze Geld'],
        unit: 'Euro',
    },
};
