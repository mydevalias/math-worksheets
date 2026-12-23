// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1685.
export default {
    sums: ['15 x 3 = 45', '15 + 45 = 60', '100 - 60 = 40', '40 : 2 = 20'],
    en: {
        text: 'A shop sells 100 toys in 4 weeks. In week 1 it sells 15 toys. In week 2 it sells 3 times as many. In weeks 3 and 4 it sells the same number each week. How many toys does it sell in week 4?',
        steps: ['Toys in week 2', 'Weeks 1 and 2 together', 'Toys left for weeks 3 and 4', 'Half of these in week 4'],
        unit: 'toys',
    },
    zh: {
        text: '一家商店4个星期卖出100个玩具。第1个星期卖出15个，第2个星期卖出的是第1个星期的3倍，第3和第4个星期卖出的一样多。第4个星期卖出多少个玩具？',
        steps: ['第2个星期', '前两个星期一共', '第3和第4个星期一共', '第4个星期是其中的一半'],
        unit: '个玩具',
    },
    es: {
        text: 'Una tienda vende 100 juguetes en 4 semanas. En la semana 1 vende 15. En la semana 2 vende el triple. En las semanas 3 y 4 vende lo mismo cada semana. ¿Cuántos juguetes vende en la semana 4?',
        steps: ['Juguetes de la semana 2', 'Semanas 1 y 2 juntas', 'Juguetes de las semanas 3 y 4', 'La mitad de esos en la semana 4'],
        unit: 'juguetes',
    },
    hi: {
        text: 'एक दुकान 4 हफ़्तों में 100 खिलौने बेचती है। हफ़्ते 1 में वह 15 खिलौने बेचती है। हफ़्ते 2 में उसके 3 गुना बेचती है। हफ़्ते 3 और 4 में वह बराबर खिलौने बेचती है। हफ़्ते 4 में वह कितने खिलौने बेचती है?',
        steps: ['हफ़्ते 2 के खिलौने', 'हफ़्ते 1 और 2 मिलाकर', 'हफ़्ते 3 और 4 के खिलौने', 'इनके आधे हफ़्ते 4 में'],
        unit: 'खिलौने',
    },
    ro: {
        text: 'Un magazin vinde 100 de jucării în 4 săptămâni. În săptămâna 1 vinde 15 jucării. În săptămâna 2 vinde de 3 ori mai multe. În săptămânile 3 și 4 vinde același număr de jucării în fiecare săptămână. Câte jucării vinde în săptămâna 4?',
        steps: ['Jucăriile din săptămâna 2', 'Săptămânile 1 și 2 împreună', 'Jucăriile din săptămânile 3 și 4', 'Jumătate din ele în săptămâna 4'],
        unit: 'jucării',
    },
    de: {
        text: 'Ein Laden verkauft in 4 Wochen 100 Spielzeuge. In Woche 1 verkauft er 15 Spielzeuge. In Woche 2 verkauft er 3-mal so viele. In den Wochen 3 und 4 verkauft er jeweils gleich viele. Wie viele Spielzeuge verkauft er in Woche 4?',
        steps: ['Spielzeuge in Woche 2', 'Wochen 1 und 2 zusammen', 'Spielzeuge für die Wochen 3 und 4', 'Die Hälfte davon in Woche 4'],
        unit: 'Spielzeuge',
    },
};
