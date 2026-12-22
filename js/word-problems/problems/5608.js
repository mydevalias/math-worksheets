// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5608.
export default {
    sums: ['3 x 7 = 21', '2 x 10 = 20', '4 x 12 = 48', '21 + 20 + 48 = 89', '5 x 89 = 445'],
    en: {
        text: 'Every day Leo works 3 hours for 7 dollars an hour, then 2 hours for 10 dollars an hour, and then 4 hours for 12 dollars an hour. How much money does he earn in 5 days?',
        steps: ['The first 3 hours', 'The next 2 hours', 'The last 4 hours', 'Money in one day', 'Money in 5 days'],
        unit: 'dollars',
    },
    zh: {
        text: '利奥每天先工作3个小时，每小时7元；再工作2个小时，每小时10元；然后工作4个小时，每小时12元。5天他一共赚多少钱？',
        steps: ['前3个小时', '接下来2个小时', '最后4个小时', '一天的钱', '5天的钱'],
        unit: '元',
    },
    es: {
        text: 'Cada día Leo trabaja 3 horas a 7 euros la hora, luego 2 horas a 10 euros la hora y después 4 horas a 12 euros la hora. ¿Cuánto dinero gana en 5 días?',
        steps: ['Las 3 primeras horas', 'Las 2 horas siguientes', 'Las 4 últimas horas', 'Dinero en un día', 'Dinero en 5 días'],
        unit: 'euros',
    },
    hi: {
        text: 'लियो रोज़ 3 घंटे 7 रुपये प्रति घंटा पर, फिर 2 घंटे 10 रुपये प्रति घंटा पर और फिर 4 घंटे 12 रुपये प्रति घंटा पर काम करता है। 5 दिनों में वह कितने रुपये कमाता है?',
        steps: ['पहले 3 घंटे', 'अगले 2 घंटे', 'आखिरी 4 घंटे', 'एक दिन के रुपये', '5 दिनों के रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'În fiecare zi Leo lucrează 3 ore cu 7 lei pe oră, apoi 2 ore cu 10 lei pe oră și apoi 4 ore cu 12 lei pe oră. Câți lei câștigă în 5 zile?',
        steps: ['Primele 3 ore', 'Următoarele 2 ore', 'Ultimele 4 ore', 'Banii dintr-o zi', 'Banii din 5 zile'],
        unit: 'lei',
    },
    de: {
        text: 'Leo arbeitet jeden Tag 3 Stunden für 7 Euro pro Stunde, dann 2 Stunden für 10 Euro pro Stunde und dann 4 Stunden für 12 Euro pro Stunde. Wie viel Geld verdient er in 5 Tagen?',
        steps: ['Die ersten 3 Stunden', 'Die nächsten 2 Stunden', 'Die letzten 4 Stunden', 'Geld an einem Tag', 'Geld in 5 Tagen'],
        unit: 'Euro',
    },
};
