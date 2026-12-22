// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3653.
export default {
    sums: ['6 x 6 = 36', '2 x 4 = 8', '6 + 2 = 8', '8 x 2 = 16', '36 + 8 + 16 = 60'],
    en: {
        text: '6 adults and 2 children eat in a restaurant. A meal costs 6 dollars for an adult and 4 dollars for a child. Every person also has a drink for 2 dollars. How much do they pay in total?',
        steps: ['Meals for the adults', 'Meals for the children', 'All the people', 'All the drinks', 'Everything together'],
        unit: 'dollars',
    },
    zh: {
        text: '6个大人和2个孩子在餐厅吃饭。大人每份餐6元，孩子每份餐4元，每人还喝一杯2元的饮料。他们一共付多少钱？',
        steps: ['大人的餐费', '孩子的餐费', '一共的人数', '饮料的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: '6 adultos y 2 niños comen en un restaurante. La comida cuesta 6 euros para un adulto y 4 euros para un niño. Cada persona toma también una bebida de 2 euros. ¿Cuánto pagan en total?',
        steps: ['Comidas de los adultos', 'Comidas de los niños', 'Todas las personas', 'Todas las bebidas', 'Todo junto'],
        unit: 'euros',
    },
    hi: {
        text: '6 बड़े और 2 बच्चे एक होटल में खाना खाते हैं। बड़े का खाना 6 रुपये और बच्चे का 4 रुपये का है। हर कोई 2 रुपये का शरबत भी लेता है। वे कुल कितने रुपये देते हैं?',
        steps: ['बड़ों का खाना', 'बच्चों का खाना', 'सारे लोग', 'सारे शरबत', 'सब मिलाकर'],
        unit: 'रुपये',
    },
    ro: {
        text: '6 adulți și 2 copii mănâncă la restaurant. O masă costă 6 lei pentru un adult și 4 lei pentru un copil. Fiecare persoană ia și o băutură de 2 lei. Câți lei plătesc în total?',
        steps: ['Mesele adulților', 'Mesele copiilor', 'Toate persoanele', 'Toate băuturile', 'Totul împreună'],
        unit: 'lei',
    },
    de: {
        text: '6 Erwachsene und 2 Kinder essen im Restaurant. Ein Essen kostet 6 Euro für Erwachsene und 4 Euro für Kinder. Jeder nimmt auch ein Getränk für 2 Euro. Wie viel bezahlen sie insgesamt?',
        steps: ['Essen für die Erwachsenen', 'Essen für die Kinder', 'Alle Leute', 'Alle Getränke', 'Alles zusammen'],
        unit: 'Euro',
    },
};
