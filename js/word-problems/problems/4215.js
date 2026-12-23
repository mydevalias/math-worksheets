// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4215.
export default {
    sums: ['4 x 20 = 80', '4 + 6 = 10', '10 x 10 = 100', '4 x 2 = 8', '8 x 20 = 160', '80 + 100 + 160 = 340', '500 - 340 = 160'],
    en: {
        text: 'A teacher has 500 dollars for books. She buys 4 maths books for 20 dollars each. She buys 6 more science books than maths books, for 10 dollars each. She buys twice as many art books as maths books, for 20 dollars each. With all the rest she buys music books. How much do the music books cost?',
        steps: ['Maths books', 'Number of science books', 'Science books', 'Number of art books', 'Art books', 'These three together', 'Music books'],
        unit: 'dollars',
    },
    zh: {
        text: '老师有500元买书。她买了4本数学书，每本20元。科学书比数学书多6本，每本10元。美术书是数学书的两倍，每本20元。剩下的钱全部买音乐书。音乐书花了多少钱？',
        steps: ['数学书的钱', '科学书的本数', '科学书的钱', '美术书的本数', '美术书的钱', '这三种一共', '音乐书的钱'],
        unit: '元',
    },
    es: {
        text: 'Una maestra tiene 500 euros para libros. Compra 4 de matemáticas a 20 euros. Compra 6 de ciencias más que de matemáticas, a 10 euros. Compra el doble de arte que de matemáticas, a 20 euros. Con todo el resto compra libros de música. ¿Cuánto cuestan los de música?',
        steps: ['Libros de matemáticas', 'Número de los de ciencias', 'Libros de ciencias', 'Número de los de arte', 'Libros de arte', 'Estos tres juntos', 'Libros de música'],
        unit: 'euros',
    },
    hi: {
        text: 'एक शिक्षिका के पास किताबों के लिए 500 रुपये हैं। वे गणित की 4 किताबें 20-20 रुपये में लेती हैं। विज्ञान की किताबें गणित से 6 ज़्यादा हैं, 10-10 रुपये की। कला की किताबें गणित से दुगुनी हैं, 20-20 रुपये की। बाकी सारे रुपयों से वे संगीत की किताबें लेती हैं। संगीत की किताबें कितने की हैं?',
        steps: ['गणित की किताबें', 'विज्ञान की किताबों की संख्या', 'विज्ञान की किताबें', 'कला की किताबों की संख्या', 'कला की किताबें', 'ये तीनों मिलाकर', 'संगीत की किताबें'],
        unit: 'रुपये',
    },
    ro: {
        text: 'O învățătoare are 500 de lei pentru cărți. Cumpără 4 cărți de matematică cu câte 20 de lei. Cumpără cu 6 mai multe cărți de științe decât de matematică, cu câte 10 lei. Cumpără de două ori mai multe cărți de artă decât de matematică, cu câte 20 de lei. Cu tot restul cumpără cărți de muzică. Cât costă cărțile de muzică?',
        steps: ['Cărțile de matematică', 'Numărul celor de științe', 'Cărțile de științe', 'Numărul celor de artă', 'Cărțile de artă', 'Acestea trei împreună', 'Cărțile de muzică'],
        unit: 'lei',
    },
    de: {
        text: 'Eine Lehrerin hat 500 Euro für Bücher. Sie kauft 4 Mathebücher für je 20 Euro. Sie kauft 6 Naturkundebücher mehr als Mathebücher, für je 10 Euro. Sie kauft doppelt so viele Kunstbücher wie Mathebücher, für je 20 Euro. Für den ganzen Rest kauft sie Musikbücher. Wie viel kosten die Musikbücher?',
        steps: ['Mathebücher', 'Anzahl der Naturkundebücher', 'Naturkundebücher', 'Anzahl der Kunstbücher', 'Kunstbücher', 'Diese drei zusammen', 'Musikbücher'],
        unit: 'Euro',
    },
};
