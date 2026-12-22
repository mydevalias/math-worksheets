// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 7366.
export default {
    sums: ['3 x 11 = 33', '42 - 33 = 9', '30 + 9 = 39'],
    en: {
        text: 'Max has 42 dollars. He buys 3 pizzas for 11 dollars each. He gives the rest of his money to Ben, who already has 30 dollars. How much money does Ben have now?',
        steps: ['Price of the pizzas', 'Money Max has left', 'Money Ben has now'],
        unit: 'dollars',
    },
    zh: {
        text: '马克斯有42元，买了3个比萨，每个11元。他把剩下的钱都给了本。本原来有30元。本现在有多少钱？',
        steps: ['比萨的价钱', '马克斯剩下的钱', '本现在的钱'],
        unit: '元',
    },
    es: {
        text: 'Max tiene 42 euros. Compra 3 pizzas de 11 euros cada una. Da el resto del dinero a Ben, que ya tiene 30 euros. ¿Cuánto dinero tiene Ben ahora?',
        steps: ['Precio de las pizzas', 'Dinero que le queda a Max', 'Dinero de Ben ahora'],
        unit: 'euros',
    },
    hi: {
        text: 'मैक्स के पास 42 रुपये हैं। वह 11-11 रुपये के 3 समोसे के पैकेट खरीदता है। बाकी रुपये वह बेन को देता है, जिसके पास पहले से 30 रुपये हैं। अब बेन के पास कितने रुपये हैं?',
        steps: ['पैकेटों का दाम', 'मैक्स के बचे हुए रुपये', 'अब बेन के रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Max are 42 de lei. Cumpără 3 pizze cu câte 11 lei. Restul banilor îi dă lui Ben, care are deja 30 de lei. Câți lei are Ben acum?',
        steps: ['Prețul pizzelor', 'Banii rămași lui Max', 'Banii lui Ben acum'],
        unit: 'lei',
    },
    de: {
        text: 'Max hat 42 Euro. Er kauft 3 Pizzen für je 11 Euro. Den Rest seines Geldes gibt er Ben, der schon 30 Euro hat. Wie viel Geld hat Ben jetzt?',
        steps: ['Preis der Pizzen', 'Geld, das Max übrig hat', 'Geld, das Ben jetzt hat'],
        unit: 'Euro',
    },
};
