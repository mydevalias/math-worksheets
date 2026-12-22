// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4400.
export default {
    sums: ['12 x 50 : 100 = 6', '10 x 10 : 100 = 1', '10 - 1 = 9', '6 x 1 = 6', '5 + 6 + 8 + 9 + 6 = 34', '60 - 34 = 26'],
    en: {
        text: 'Nina has 60 dollars. She buys celery for 5 dollars and bread for 8 dollars. Cereal costs 12 dollars, but today it is 50% off. Milk costs 10 dollars, but today it is 10% off. She also buys 6 potatoes for 1 dollar each. How much money is left for coffee?',
        steps: ['50% of the cereal price: she pays this half', '10% off the milk', 'Price of the milk today', 'The potatoes', 'Everything she buys', 'Money left for coffee'],
        unit: 'dollars',
    },
    zh: {
        text: '妮娜有60元。她买芹菜花5元，买面包花8元。麦片原价12元，今天便宜50%。牛奶原价10元，今天便宜10%。她还买了6个土豆，每个1元。还剩多少钱可以买咖啡？',
        steps: ['麦片价钱的50%，她付这一半', '牛奶便宜的10%', '牛奶今天的价钱', '土豆的钱', '买的东西一共', '剩下买咖啡的钱'],
        unit: '元',
    },
    es: {
        text: 'Nina tiene 60 euros. Compra apio por 5 euros y pan por 8 euros. Los cereales cuestan 12 euros, pero hoy tienen un 50% de descuento. La leche cuesta 10 euros, pero hoy tiene un 10% de descuento. También compra 6 patatas a 1 euro cada una. ¿Cuánto dinero le queda para café?',
        steps: ['El 50% del precio de los cereales: paga esa mitad', 'El 10% de descuento de la leche', 'Precio de la leche hoy', 'Las patatas', 'Todo lo que compra', 'Dinero que queda para café'],
        unit: 'euros',
    },
    hi: {
        text: 'नीना के पास 60 रुपये हैं। वह 5 रुपये की सब्ज़ी और 8 रुपये की ब्रेड खरीदती है। दलिया 12 रुपये का है, पर आज उस पर 50% की छूट है। दूध 10 रुपये का है, पर आज उस पर 10% की छूट है। वह 1-1 रुपये के 6 आलू भी खरीदती है। कॉफ़ी के लिए कितने रुपये बचे?',
        steps: ['दलिये के दाम का 50%: वह यही आधा देती है', 'दूध पर 10% की छूट', 'दूध का आज का दाम', 'आलू के रुपये', 'कुल खर्च', 'कॉफ़ी के लिए बचे रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Nina are 60 de lei. Cumpără țelină cu 5 lei și pâine cu 8 lei. Cerealele costă 12 lei, dar azi au reducere de 50%. Laptele costă 10 lei, dar azi are reducere de 10%. Mai cumpără 6 cartofi cu câte 1 leu. Câți lei îi rămân pentru cafea?',
        steps: ['50% din prețul cerealelor: plătește această jumătate', 'Reducerea de 10% la lapte', 'Prețul laptelui azi', 'Cartofii', 'Tot ce cumpără', 'Banii rămași pentru cafea'],
        unit: 'lei',
    },
    de: {
        text: 'Nina hat 60 Euro. Sie kauft Sellerie für 5 Euro und Brot für 8 Euro. Müsli kostet 12 Euro, aber heute ist es 50% billiger. Milch kostet 10 Euro, aber heute ist sie 10% billiger. Sie kauft auch 6 Kartoffeln für je 1 Euro. Wie viel Geld bleibt für Kaffee?',
        steps: ['50% vom Müslipreis: Diese Hälfte bezahlt sie', '10% Rabatt auf die Milch', 'Preis der Milch heute', 'Die Kartoffeln', 'Alles, was sie kauft', 'Geld, das für Kaffee bleibt'],
        unit: 'Euro',
    },
};
