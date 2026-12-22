// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2605.
export default {
    sums: ['250 + 120 = 370', '250 + 370 = 620', '750 - 620 = 130'],
    en: {
        text: 'Max has 750 stickers. He gives 250 to Ben. He gives Sam 120 more than Ben. How many stickers does Max keep?',
        steps: ['Stickers for Sam', 'Stickers he gives away', 'Stickers he keeps'],
        unit: 'stickers',
    },
    zh: {
        text: '马克斯有750张贴纸。他给了本250张，给萨姆的比给本的多120张。马克斯自己留下多少张？',
        steps: ['给萨姆的贴纸', '一共送出的贴纸', '留下的贴纸'],
        unit: '张贴纸',
    },
    es: {
        text: 'Max tiene 750 pegatinas. Le da 250 a Ben. A Sam le da 120 más que a Ben. ¿Con cuántas pegatinas se queda Max?',
        steps: ['Pegatinas para Sam', 'Pegatinas que da', 'Pegatinas que se queda'],
        unit: 'pegatinas',
    },
    hi: {
        text: 'मैक्स के पास 750 स्टिकर हैं। वह 250 बेन को देता है। सैम को वह बेन से 120 ज़्यादा देता है। मैक्स के पास कितने स्टिकर रहते हैं?',
        steps: ['सैम के स्टिकर', 'कुल दिए हुए स्टिकर', 'उसके पास रहे स्टिकर'],
        unit: 'स्टिकर',
    },
    ro: {
        text: 'Max are 750 de abțibilduri. Îi dă lui Ben 250. Lui Sam îi dă cu 120 mai multe decât lui Ben. Câte abțibilduri păstrează Max?',
        steps: ['Abțibildurile pentru Sam', 'Câte dă în total', 'Câte păstrează'],
        unit: 'abțibilduri',
    },
    de: {
        text: 'Max hat 750 Sticker. Er gibt Ben 250. Sam gibt er 120 mehr als Ben. Wie viele Sticker behält Max?',
        steps: ['Sticker für Sam', 'Verschenkte Sticker', 'Sticker, die er behält'],
        unit: 'Sticker',
    },
};
