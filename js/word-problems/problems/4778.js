// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4778.
export default {
    sums: ['20 x 25 : 100 = 5', '20 - 5 = 15', '15 : 3 = 5', '15 - 5 = 10', '8 - 5 = 3', '5 x 15 = 75', '3 x 10 = 30', '75 + 30 = 105'],
    en: {
        text: 'A chair costs 20 dollars. Today all chairs are 25% cheaper. If you buy more than 5 chairs, the chairs after the first 5 are one third cheaper again. How much do 8 chairs cost today?',
        steps: ['25% of 20 dollars', 'A chair today', 'One third of that', 'A chair after the first 5', 'Chairs after the first 5', 'The first 5 chairs', 'The other chairs', 'All the chairs'],
        unit: 'dollars',
    },
    zh: {
        text: '一把椅子20元，今天所有椅子便宜25%。如果买5把以上，第5把以后的椅子在今天的价钱上再便宜三分之一。今天买8把椅子要多少钱？',
        steps: ['20元的25%', '今天一把椅子的价钱', '它的三分之一', '第5把以后每把的价钱', '第5把以后有几把', '前5把椅子', '其他的椅子', '所有的椅子'],
        unit: '元',
    },
    es: {
        text: 'Una silla cuesta 20 euros. Hoy todas están un 25% más baratas. Si compras más de 5, las sillas después de las 5 primeras tienen otro tercio menos. ¿Cuánto cuestan hoy 8 sillas?',
        steps: ['El 25% de 20 euros', 'Una silla hoy', 'Un tercio de eso', 'Una silla después de las 5 primeras', 'Sillas después de las 5 primeras', 'Las 5 primeras sillas', 'Las otras sillas', 'Todas las sillas'],
        unit: 'euros',
    },
    hi: {
        text: 'एक कुर्सी 20 रुपये की है। आज सब कुर्सियाँ 25% सस्ती हैं। 5 से ज़्यादा कुर्सियाँ लेने पर, पहली 5 के बाद वाली कुर्सियाँ आज के दाम से एक तिहाई और सस्ती हैं। आज 8 कुर्सियाँ कितने की हैं?',
        steps: ['20 रुपये का 25%', 'आज एक कुर्सी', 'उसका एक तिहाई', 'पहली 5 के बाद एक कुर्सी', 'पहली 5 के बाद की कुर्सियाँ', 'पहली 5 कुर्सियाँ', 'बाकी कुर्सियाँ', 'सारी कुर्सियाँ'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Un scaun costă 20 de lei. Azi toate scaunele sunt cu 25% mai ieftine. Dacă iei mai mult de 5, scaunele de după primele 5 sunt cu încă o treime mai ieftine. Cât costă azi 8 scaune?',
        steps: ['25% din 20 de lei', 'Un scaun azi', 'O treime din asta', 'Un scaun după primele 5', 'Scaunele de după primele 5', 'Primele 5 scaune', 'Celelalte scaune', 'Toate scaunele'],
        unit: 'lei',
    },
    de: {
        text: 'Ein Stuhl kostet 20 Euro. Heute sind alle Stühle 25% billiger. Wenn man mehr als 5 Stühle kauft, sind die Stühle nach den ersten 5 noch einmal um ein Drittel billiger. Wie viel kosten 8 Stühle heute?',
        steps: ['25% von 20 Euro', 'Ein Stuhl heute', 'Ein Drittel davon', 'Ein Stuhl nach den ersten 5', 'Stühle nach den ersten 5', 'Die ersten 5 Stühle', 'Die anderen Stühle', 'Alle Stühle'],
        unit: 'Euro',
    },
};
