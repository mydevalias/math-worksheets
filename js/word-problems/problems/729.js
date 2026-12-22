// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 729.
export default {
    sums: ['2 x 20 = 40', '2 x 5 = 10', '3 x 4 = 12', '2 x 2 = 4', '10 + 12 + 4 = 26', '40 - 26 = 14'],
    en: {
        text: 'Nina has 2 notes of 20 dollars. She buys 2 posters for 5 dollars each, 3 notebooks for 4 dollars each and 2 bookmarks for 2 dollars each. How much money does she have left?',
        steps: ['Money she has', 'The posters', 'The notebooks', 'The bookmarks', 'Everything together', 'Money that is left'],
        unit: 'dollars',
    },
    zh: {
        text: '妮娜有2张20元的钱。她买了2张海报，每张5元；3本笔记本，每本4元；2个书签，每个2元。她还剩多少钱？',
        steps: ['她有的钱', '海报的钱', '笔记本的钱', '书签的钱', '一共花的钱', '剩下的钱'],
        unit: '元',
    },
    es: {
        text: 'Nina tiene 2 billetes de 20 euros. Compra 2 pósteres de 5 euros, 3 cuadernos de 4 euros y 2 marcapáginas de 2 euros. ¿Cuánto dinero le queda?',
        steps: ['Dinero que tiene', 'Los pósteres', 'Los cuadernos', 'Los marcapáginas', 'Todo junto', 'Dinero que queda'],
        unit: 'euros',
    },
    hi: {
        text: 'नीना के पास 20-20 रुपये के 2 नोट हैं। वह 5-5 रुपये के 2 पोस्टर, 4-4 रुपये की 3 कॉपियाँ और 2-2 रुपये के 2 बुकमार्क खरीदती है। उसके पास कितने रुपये बचे?',
        steps: ['उसके पास रुपये', 'पोस्टरों का दाम', 'कॉपियों का दाम', 'बुकमार्कों का दाम', 'सब मिलाकर', 'बचे हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Nina are 2 bancnote de 20 de lei. Cumpără 2 postere cu câte 5 lei, 3 caiete cu câte 4 lei și 2 semne de carte cu câte 2 lei. Câți lei îi rămân?',
        steps: ['Banii pe care îi are', 'Posterele', 'Caietele', 'Semnele de carte', 'Totul împreună', 'Banii rămași'],
        unit: 'lei',
    },
    de: {
        text: 'Nina hat 2 Scheine zu 20 Euro. Sie kauft 2 Poster für je 5 Euro, 3 Hefte für je 4 Euro und 2 Lesezeichen für je 2 Euro. Wie viel Geld hat sie noch?',
        steps: ['Geld, das sie hat', 'Die Poster', 'Die Hefte', 'Die Lesezeichen', 'Alles zusammen', 'Geld, das übrig ist'],
        unit: 'Euro',
    },
};
