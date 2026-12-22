// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1252.
export default {
    sums: ['9 x 5 = 45', '4 x 4 = 16', '6 x 3 = 18', '45 + 16 + 18 = 79'],
    en: {
        text: 'Ben buys 9 films for 5 dollars each, 4 books for 4 dollars each and 6 pens for 3 dollars each. How much does he pay in total?',
        steps: ['The films', 'The books', 'The pens', 'Everything together'],
        unit: 'dollars',
    },
    zh: {
        text: '本买了9部电影，每部5元；4本书，每本4元；6支笔，每支3元。他一共付多少钱？',
        steps: ['电影的钱', '书的钱', '笔的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'Ben compra 9 películas de 5 euros cada una, 4 libros de 4 euros cada uno y 6 bolígrafos de 3 euros cada uno. ¿Cuánto paga en total?',
        steps: ['Las películas', 'Los libros', 'Los bolígrafos', 'Todo junto'],
        unit: 'euros',
    },
    hi: {
        text: 'बेन 5-5 रुपये की 9 फ़िल्में, 4-4 रुपये की 4 किताबें और 3-3 रुपये के 6 पेन खरीदता है। वह कुल कितने रुपये देता है?',
        steps: ['फ़िल्मों का दाम', 'किताबों का दाम', 'पेनों का दाम', 'सब मिलाकर'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Ben cumpără 9 filme cu câte 5 lei, 4 cărți cu câte 4 lei și 6 pixuri cu câte 3 lei. Câți lei plătește în total?',
        steps: ['Filmele', 'Cărțile', 'Pixurile', 'Totul împreună'],
        unit: 'lei',
    },
    de: {
        text: 'Ben kauft 9 Filme für je 5 Euro, 4 Bücher für je 4 Euro und 6 Stifte für je 3 Euro. Wie viel bezahlt er insgesamt?',
        steps: ['Die Filme', 'Die Bücher', 'Die Stifte', 'Alles zusammen'],
        unit: 'Euro',
    },
};
