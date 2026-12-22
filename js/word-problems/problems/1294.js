// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1294.
export default {
    sums: ['3 x 15 = 45', '5 x 17 = 85', '45 + 85 = 130', '130 x 10 : 100 = 13', '130 - 13 = 117'],
    en: {
        text: 'A grandfather buys 3 shorts for 15 dollars each. A grandmother buys 5 shirts for 17 dollars each. Today older people pay 10% less. How much do they pay together?',
        steps: ['The shorts', 'The shirts', 'Both together', 'The discount: 10%', 'What they pay'],
        unit: 'dollars',
    },
    zh: {
        text: '爷爷买了3条短裤，每条15元。奶奶买了5件衬衫，每件17元。今天老年人可以少付10%。他们一共付多少钱？',
        steps: ['短裤的钱', '衬衫的钱', '一共的钱', '便宜的钱：10%', '要付的钱'],
        unit: '元',
    },
    es: {
        text: 'Un abuelo compra 3 pantalones cortos de 15 euros cada uno. Una abuela compra 5 camisas de 17 euros cada una. Hoy las personas mayores pagan un 10% menos. ¿Cuánto pagan juntos?',
        steps: ['Los pantalones', 'Las camisas', 'Los dos juntos', 'El descuento: 10%', 'Lo que pagan'],
        unit: 'euros',
    },
    hi: {
        text: 'दादा 15-15 रुपये की 3 निकर खरीदते हैं। दादी 17-17 रुपये की 5 कमीज़ें खरीदती हैं। आज बूढ़े लोगों को 10% कम देना है। दोनों मिलकर कितने रुपये देते हैं?',
        steps: ['निकर का दाम', 'कमीज़ों का दाम', 'दोनों मिलाकर', 'छूट: 10%', 'वे इतने रुपये देते हैं'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un bunic cumpără 3 perechi de pantaloni scurți cu câte 15 lei. O bunică cumpără 5 cămăși cu câte 17 lei. Azi persoanele în vârstă plătesc cu 10% mai puțin. Câți lei plătesc împreună?',
        steps: ['Pantalonii', 'Cămășile', 'Amândouă împreună', 'Reducerea: 10%', 'Cât plătesc'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Opa kauft 3 kurze Hosen für je 15 Euro. Eine Oma kauft 5 Hemden für je 17 Euro. Heute bezahlen ältere Leute 10% weniger. Wie viel bezahlen sie zusammen?',
        steps: ['Die kurzen Hosen', 'Die Hemden', 'Beides zusammen', 'Der Rabatt: 10%', 'Was sie bezahlen'],
        unit: 'Euro',
    },
};
