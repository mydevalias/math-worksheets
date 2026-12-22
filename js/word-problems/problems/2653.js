// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2653.
export default {
    sums: ['3 x 10 = 30', '15 x 5 = 75', '30 + 75 = 105', '150 - 105 = 45'],
    en: {
        text: 'A school band washes cars because it needs 150 dollars. 3 families pay 10 dollars each and 15 families pay 5 dollars each. How much money does the band still need?',
        steps: ['The first 3 families', 'The other 15 families', 'All the money so far', 'Money the band still needs'],
        unit: 'dollars',
    },
    zh: {
        text: '学校乐队洗车赚钱，需要150元。3个家庭每家付10元，15个家庭每家付5元。乐队还差多少钱？',
        steps: ['前3个家庭', '另外15个家庭', '现在一共的钱', '还差的钱'],
        unit: '元',
    },
    es: {
        text: 'La banda del colegio lava coches porque necesita 150 euros. 3 familias pagan 10 euros cada una y 15 familias pagan 5 euros cada una. ¿Cuánto dinero le falta a la banda?',
        steps: ['Las 3 primeras familias', 'Las otras 15 familias', 'Todo el dinero hasta ahora', 'Dinero que falta'],
        unit: 'euros',
    },
    hi: {
        text: 'स्कूल का बैंड गाड़ियाँ धोता है, क्योंकि उसे 150 रुपये चाहिए। 3 परिवार 10-10 रुपये और 15 परिवार 5-5 रुपये देते हैं। बैंड को और कितने रुपये चाहिए?',
        steps: ['पहले 3 परिवार', 'बाकी 15 परिवार', 'अब तक के सारे रुपये', 'और इतने रुपये चाहिए'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Trupa școlii spală mașini pentru că are nevoie de 150 de lei. 3 familii plătesc câte 10 lei, iar 15 familii plătesc câte 5 lei. De câți lei mai are nevoie trupa?',
        steps: ['Primele 3 familii', 'Celelalte 15 familii', 'Toți banii de până acum', 'Banii care lipsesc'],
        unit: 'lei',
    },
    de: {
        text: 'Eine Schulband wäscht Autos, weil sie 150 Euro braucht. 3 Familien zahlen je 10 Euro, und 15 Familien zahlen je 5 Euro. Wie viel Geld fehlt der Band noch?',
        steps: ['Die ersten 3 Familien', 'Die anderen 15 Familien', 'Das ganze Geld bisher', 'Geld, das noch fehlt'],
        unit: 'Euro',
    },
};
