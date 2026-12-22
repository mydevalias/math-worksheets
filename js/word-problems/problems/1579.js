// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1579.
export default {
    sums: ['55 : 5 = 11', '3 x 11 = 33', '2 x 11 = 22', '33 + 22 = 55', '100 - 55 = 45'],
    en: {
        text: '5 chairs cost 55 dollars. A table costs as much as 3 chairs. Max has 100 dollars and buys one table and 2 chairs. How much money does he have left?',
        steps: ['One chair', 'The table', '2 chairs', 'Everything together', 'Money that is left'],
        unit: 'dollars',
    },
    zh: {
        text: '5把椅子55元，一张桌子的价钱等于3把椅子。马克斯有100元，买了一张桌子和2把椅子。他还剩多少钱？',
        steps: ['一把椅子', '桌子', '2把椅子', '一共的钱', '剩下的钱'],
        unit: '元',
    },
    es: {
        text: '5 sillas cuestan 55 euros. Una mesa cuesta lo mismo que 3 sillas. Max tiene 100 euros y compra una mesa y 2 sillas. ¿Cuánto dinero le queda?',
        steps: ['Una silla', 'La mesa', '2 sillas', 'Todo junto', 'Dinero que queda'],
        unit: 'euros',
    },
    hi: {
        text: '5 कुर्सियाँ 55 रुपये की हैं। एक मेज़ का दाम 3 कुर्सियों के बराबर है। मैक्स के पास 100 रुपये हैं और वह एक मेज़ और 2 कुर्सियाँ खरीदता है। उसके पास कितने रुपये बचे?',
        steps: ['एक कुर्सी', 'मेज़', '2 कुर्सियाँ', 'सब मिलाकर', 'बचे हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: '5 scaune costă 55 de lei. O masă costă cât 3 scaune. Max are 100 de lei și cumpără o masă și 2 scaune. Câți lei îi rămân?',
        steps: ['Un scaun', 'Masa', '2 scaune', 'Totul împreună', 'Banii rămași'],
        unit: 'lei',
    },
    de: {
        text: '5 Stühle kosten 55 Euro. Ein Tisch kostet so viel wie 3 Stühle. Max hat 100 Euro und kauft einen Tisch und 2 Stühle. Wie viel Geld hat er noch?',
        steps: ['Ein Stuhl', 'Der Tisch', '2 Stühle', 'Alles zusammen', 'Geld, das übrig ist'],
        unit: 'Euro',
    },
};
