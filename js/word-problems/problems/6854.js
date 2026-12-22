// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6854.
export default {
    sums: ['480 x 5 : 100 = 24', '480 - 24 = 456', '456 - 150 = 306', '306 : 3 = 102'],
    en: {
        text: 'A family buys a TV for 480 dollars and gets 5% off. They pay 150 dollars now. They pay the rest in 3 equal parts, one part a month. How much do they pay each month?',
        steps: ['5% of 480 dollars', 'Price they pay', 'Money they still owe', 'One of the 3 parts'],
        unit: 'dollars',
    },
    zh: {
        text: '一家人买一台480元的电视机，便宜5%。他们现在付150元，其余的分3个月付，每月付的一样多。他们每个月付多少钱？',
        steps: ['480元的5%', '便宜后的价钱', '还没付的钱', '3份中的一份'],
        unit: '元',
    },
    es: {
        text: 'Una familia compra un televisor de 480 euros con un 5% de descuento. Paga 150 euros ahora. Paga el resto en 3 partes iguales, una al mes. ¿Cuánto paga cada mes?',
        steps: ['El 5% de 480 euros', 'Precio que paga', 'Dinero que falta por pagar', 'Una de las 3 partes'],
        unit: 'euros',
    },
    hi: {
        text: 'एक परिवार 480 रुपये का टीवी 5% छूट पर खरीदता है। वे अभी 150 रुपये देते हैं। बाकी वे 3 बराबर हिस्सों में देते हैं, हर महीने एक हिस्सा। वे हर महीने कितने रुपये देते हैं?',
        steps: ['480 रुपये का 5%', 'छूट के बाद दाम', 'बाकी रुपये', '3 में से एक हिस्सा'],
        unit: 'रुपये',
    },
    ro: {
        text: 'O familie cumpără un televizor de 480 de lei cu o reducere de 5%. Plătește acum 150 de lei. Restul îl plătește în 3 părți egale, câte una pe lună. Cât plătește în fiecare lună?',
        steps: ['5% din 480 de lei', 'Prețul plătit', 'Banii rămași de plătit', 'Una dintre cele 3 părți'],
        unit: 'lei',
    },
    de: {
        text: 'Eine Familie kauft einen Fernseher für 480 Euro und bekommt 5% Rabatt. Sie zahlt jetzt 150 Euro. Den Rest zahlt sie in 3 gleichen Teilen, einen Teil pro Monat. Wie viel zahlt sie jeden Monat?',
        steps: ['5% von 480 Euro', 'Preis mit Rabatt', 'Geld, das noch fehlt', 'Einer der 3 Teile'],
        unit: 'Euro',
    },
};
