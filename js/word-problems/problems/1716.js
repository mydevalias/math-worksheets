// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1716.
export default {
    sums: ['5 x 2 = 10', '10 + 18 + 8 = 36', '50 - 36 = 14'],
    en: {
        text: 'Sam has 50 dollars. He buys 5 pairs of socks for 2 dollars each, a ball for 18 dollars and shorts for 8 dollars. How much money does he have left?',
        steps: ['The socks', 'Everything together', 'Money that is left'],
        unit: 'dollars',
    },
    zh: {
        text: '萨姆有50元。他买了5双袜子，每双2元，还买了一个18元的球和一条8元的短裤。他还剩多少钱？',
        steps: ['袜子的钱', '所有东西一共', '剩下的钱'],
        unit: '元',
    },
    es: {
        text: 'Sam tiene 50 euros. Compra 5 pares de calcetines a 2 euros cada uno, un balón de 18 euros y un pantalón corto de 8 euros. ¿Cuánto dinero le queda?',
        steps: ['Los calcetines', 'Todo junto', 'Dinero que queda'],
        unit: 'euros',
    },
    hi: {
        text: 'सैम के पास 50 रुपये हैं। वह 2-2 रुपये के 5 जोड़ी मोज़े, 18 रुपये की गेंद और 8 रुपये की निकर खरीदता है। उसके पास कितने रुपये बचे?',
        steps: ['मोज़ों का दाम', 'सब मिलाकर', 'बचे हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Sam are 50 de lei. Cumpără 5 perechi de șosete cu câte 2 lei, o minge de 18 lei și pantaloni scurți de 8 lei. Câți lei îi rămân?',
        steps: ['Șosetele', 'Totul împreună', 'Banii rămași'],
        unit: 'lei',
    },
    de: {
        text: 'Sam hat 50 Euro. Er kauft 5 Paar Socken für je 2 Euro, einen Ball für 18 Euro und eine kurze Hose für 8 Euro. Wie viel Geld hat er noch?',
        steps: ['Die Socken', 'Alles zusammen', 'Geld, das übrig ist'],
        unit: 'Euro',
    },
};
