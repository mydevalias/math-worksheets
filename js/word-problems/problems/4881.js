// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4881.
export default {
    sums: ['3 + 5 = 8', '2 x 8 = 16', '16 + 8 = 24', '24 : 80 x 100 = 30', '30 - 20 = 10'],
    en: {
        text: 'Tom and Leo eat out. Each of them has a burger for 3 dollars and a shake for 5 dollars. They share chips for 8 dollars. This is 80% of the money they have together. Tom has 20 dollars. How much does Leo have?',
        steps: ['Food for one boy', 'Food for both boys', 'Add the chips', 'All their money: 100%', 'Money Leo has'],
        unit: 'dollars',
    },
    zh: {
        text: '汤姆和利奥在外面吃饭。每人吃一个3元的汉堡，喝一杯5元的奶昔。他们合吃一份8元的薯条。这些花掉了他们两人所有钱的80%。汤姆有20元。利奥有多少钱？',
        steps: ['一个人吃的钱', '两个人吃的钱', '加上薯条', '两人所有的钱：100%', '利奥的钱'],
        unit: '元',
    },
    es: {
        text: 'Tom y Leo comen fuera. Cada uno toma una hamburguesa de 3 euros y un batido de 5 euros. Comparten unas patatas de 8 euros. Eso es el 80% del dinero que tienen juntos. Tom tiene 20 euros. ¿Cuánto tiene Leo?',
        steps: ['Comida de un niño', 'Comida de los dos', 'Suma las patatas', 'Todo su dinero: 100%', 'Dinero de Leo'],
        unit: 'euros',
    },
    hi: {
        text: 'टॉम और लियो बाहर खाना खाते हैं। हर एक 3 रुपये का समोसा और 5 रुपये की लस्सी लेता है। वे 8 रुपये की एक प्लेट पकौड़े मिलकर खाते हैं। यह दोनों के कुल पैसों का 80% है। टॉम के पास 20 रुपये हैं। लियो के पास कितने हैं?',
        steps: ['एक लड़के का खाना', 'दोनों का खाना', 'पकौड़े जोड़ो', 'दोनों के सारे पैसे: 100%', 'लियो के रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Tom și Leo mănâncă în oraș. Fiecare ia un burger de 3 lei și un milkshake de 5 lei. Împart o porție de cartofi de 8 lei. Aceasta reprezintă 80% din banii pe care îi au împreună. Tom are 20 de lei. Câți lei are Leo?',
        steps: ['Mâncarea unui băiat', 'Mâncarea amândurora', 'Adună cartofii', 'Toți banii lor: 100%', 'Banii lui Leo'],
        unit: 'lei',
    },
    de: {
        text: 'Tom und Leo gehen essen. Jeder von ihnen nimmt einen Burger für 3 Euro und einen Milchshake für 5 Euro. Sie teilen sich Pommes für 8 Euro. Das sind 80% von dem Geld, das sie zusammen haben. Tom hat 20 Euro. Wie viel hat Leo?',
        steps: ['Essen für einen Jungen', 'Essen für beide Jungen', 'Mit den Pommes', 'Ihr ganzes Geld: 100%', 'Geld von Leo'],
        unit: 'Euro',
    },
};
