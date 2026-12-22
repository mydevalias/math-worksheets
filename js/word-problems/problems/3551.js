// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3551.
export default {
    sums: ['5 x 8 = 40', '4 x 40 = 160', '8 x 50 : 100 = 4', '8 + 4 = 12', '4 x 12 = 48', '160 + 48 = 208'],
    en: {
        text: 'Ben earns 8 dollars a day and works 5 days a week. He also works one extra day each week, and for that day he gets 50% more. How much does he earn in 4 weeks?',
        steps: ['Money for 5 days', 'The same for 4 weeks', '50% of 8 dollars', 'Money for one extra day', 'Extra days in 4 weeks', 'All the money'],
        unit: 'dollars',
    },
    zh: {
        text: '本每天赚8元，每周工作5天。他每周还多工作一天，那一天的钱多50%。4周他一共赚多少钱？',
        steps: ['5天的钱', '4周的钱', '8元的50%', '多工作一天的钱', '4周多工作的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'Ben gana 8 euros al día y trabaja 5 días por semana. También trabaja un día extra cada semana, y por ese día recibe un 50% más. ¿Cuánto gana en 4 semanas?',
        steps: ['Dinero por 5 días', 'Lo mismo en 4 semanas', 'El 50% de 8 euros', 'Dinero por un día extra', 'Días extra en 4 semanas', 'Todo el dinero'],
        unit: 'euros',
    },
    hi: {
        text: 'बेन रोज़ 8 रुपये कमाता है और हफ़्ते में 5 दिन काम करता है। वह हर हफ़्ते एक दिन और काम करता है, और उस दिन के उसे 50% ज़्यादा मिलते हैं। 4 हफ़्तों में वह कितने रुपये कमाता है?',
        steps: ['5 दिनों के रुपये', 'यही 4 हफ़्तों में', '8 रुपये का 50%', 'एक अतिरिक्त दिन के रुपये', '4 हफ़्तों के अतिरिक्त दिन', 'सारे रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Ben câștigă 8 lei pe zi și lucrează 5 zile pe săptămână. Mai lucrează și o zi în plus în fiecare săptămână, iar pentru acea zi primește cu 50% mai mult. Cât câștigă în 4 săptămâni?',
        steps: ['Banii pe 5 zile', 'La fel pentru 4 săptămâni', '50% din 8 lei', 'Banii pe o zi în plus', 'Zilele în plus din 4 săptămâni', 'Toți banii'],
        unit: 'lei',
    },
    de: {
        text: 'Ben verdient 8 Euro am Tag und arbeitet 5 Tage in der Woche. Er arbeitet auch jede Woche einen Tag extra, und für diesen Tag bekommt er 50% mehr. Wie viel verdient er in 4 Wochen?',
        steps: ['Geld für 5 Tage', 'Das Gleiche für 4 Wochen', '50% von 8 Euro', 'Geld für einen Extratag', 'Extratage in 4 Wochen', 'Das ganze Geld'],
        unit: 'Euro',
    },
};
