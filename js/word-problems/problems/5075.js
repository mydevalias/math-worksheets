// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5075.
export default {
    sums: ['20 x 50 : 100 = 10', '20 + 10 = 30', '6 x 20 = 120', '9 x 30 = 270', '120 + 270 = 390'],
    en: {
        text: 'A dog salon takes 20 dollars for a small dog and 50% more for a big dog. Today it washes 6 small dogs and 9 big dogs. How much money does it get?',
        steps: ['50% of 20 dollars', 'Price for a big dog', 'Money for the small dogs', 'Money for the big dogs', 'All the money'],
        unit: 'dollars',
    },
    zh: {
        text: '宠物店洗一只小狗收20元，洗一只大狗的价钱贵50%。今天洗了6只小狗和9只大狗。一共收到多少钱？',
        steps: ['20元的50%', '洗一只大狗的价钱', '小狗的钱', '大狗的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'Una peluquería de perros cobra 20 euros por un perro pequeño y un 50% más por uno grande. Hoy lava 6 perros pequeños y 9 grandes. ¿Cuánto dinero recibe?',
        steps: ['El 50% de 20 euros', 'Precio de un perro grande', 'Dinero por los pequeños', 'Dinero por los grandes', 'Todo el dinero'],
        unit: 'euros',
    },
    hi: {
        text: 'एक दुकान छोटे कुत्ते को नहलाने के 20 रुपये और बड़े कुत्ते के 50% ज़्यादा लेती है। आज वहाँ 6 छोटे और 9 बड़े कुत्ते नहलाए गए। दुकान को कितने रुपये मिले?',
        steps: ['20 रुपये का 50%', 'बड़े कुत्ते के रुपये', 'छोटे कुत्तों के रुपये', 'बड़े कुत्तों के रुपये', 'सारे रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un salon pentru câini cere 20 de lei pentru un câine mic și cu 50% mai mult pentru unul mare. Azi spală 6 câini mici și 9 câini mari. Câți lei primește?',
        steps: ['50% din 20 de lei', 'Prețul pentru un câine mare', 'Banii pentru câinii mici', 'Banii pentru câinii mari', 'Toți banii'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Hundesalon nimmt 20 Euro für einen kleinen Hund und 50% mehr für einen großen Hund. Heute wäscht er 6 kleine Hunde und 9 große Hunde. Wie viel Geld bekommt er?',
        steps: ['50% von 20 Euro', 'Preis für einen großen Hund', 'Geld für die kleinen Hunde', 'Geld für die großen Hunde', 'Das ganze Geld'],
        unit: 'Euro',
    },
};
