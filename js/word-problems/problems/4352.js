// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4352.
export default {
    sums: ['7 x 4 = 28', '2 x 7 = 14', '28 + 14 = 42', '56 - 42 = 14'],
    en: {
        text: 'Max has 56 dollars. He buys 7 notebooks for 4 dollars each and 2 books for 7 dollars each. How much money does he have left?',
        steps: ['The notebooks', 'The books', 'Everything together', 'Money that is left'],
        unit: 'dollars',
    },
    zh: {
        text: '马克斯有56元。他买了7本笔记本，每本4元，还买了2本书，每本7元。他还剩多少钱？',
        steps: ['笔记本的钱', '书的钱', '一共花的钱', '剩下的钱'],
        unit: '元',
    },
    es: {
        text: 'Max tiene 56 euros. Compra 7 cuadernos de 4 euros cada uno y 2 libros de 7 euros cada uno. ¿Cuánto dinero le queda?',
        steps: ['Los cuadernos', 'Los libros', 'Todo junto', 'Dinero que queda'],
        unit: 'euros',
    },
    hi: {
        text: 'मैक्स के पास 56 रुपये हैं। वह 4-4 रुपये की 7 कॉपियाँ और 7-7 रुपये की 2 किताबें खरीदता है। उसके पास कितने रुपये बचे?',
        steps: ['कॉपियों का दाम', 'किताबों का दाम', 'सब मिलाकर', 'बचे हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Max are 56 de lei. Cumpără 7 caiete cu câte 4 lei și 2 cărți cu câte 7 lei. Câți lei îi rămân?',
        steps: ['Caietele', 'Cărțile', 'Totul împreună', 'Banii rămași'],
        unit: 'lei',
    },
    de: {
        text: 'Max hat 56 Euro. Er kauft 7 Hefte für je 4 Euro und 2 Bücher für je 7 Euro. Wie viel Geld hat er noch?',
        steps: ['Die Hefte', 'Die Bücher', 'Alles zusammen', 'Geld, das übrig ist'],
        unit: 'Euro',
    },
};
