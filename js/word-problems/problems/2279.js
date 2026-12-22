// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2279.
export default {
    sums: ['4 x 60 = 240', '6 x 20 = 120', '6 : 3 x 60 = 120', '240 - 120 = 120', '120 : 30 x 3 = 12', '12 x 15 = 180', '120 + 180 = 300', '5 x 300 = 1500'],
    en: {
        text: 'Leo walks dogs 4 hours a day, always 3 dogs at once. A walk of 30 minutes costs 15 dollars for each dog. A walk of 60 minutes costs 20 dollars for each dog. Every day 6 dogs have the long walk and all the others have the short walk. How much money does he get in 5 days?',
        steps: ['Minutes in a day', 'Money for the long walks', 'Minutes for the long walks', 'Minutes that are left', 'Dogs on short walks', 'Money for the short walks', 'Money in one day', 'Money in 5 days'],
        unit: 'dollars',
    },
    zh: {
        text: '利奥每天遛狗4个小时，每次都同时遛3只。遛30分钟每只狗收15元，遛60分钟每只狗收20元。每天有6只狗遛长的，其余的都遛短的。5天他一共收到多少钱？',
        steps: ['一天的分钟数', '遛长的收的钱', '遛长的分钟数', '剩下的分钟数', '遛短的狗', '遛短的收的钱', '一天的钱', '5天的钱'],
        unit: '元',
    },
    es: {
        text: 'Leo pasea perros 4 horas al día, siempre 3 perros a la vez. Un paseo de 30 minutos cuesta 15 euros por perro. Uno de 60 minutos cuesta 20 euros por perro. Cada día 6 perros hacen el paseo largo y todos los demás hacen el corto. ¿Cuánto dinero recibe en 5 días?',
        steps: ['Minutos en un día', 'Dinero por los paseos largos', 'Minutos de los paseos largos', 'Minutos que quedan', 'Perros con paseo corto', 'Dinero por los paseos cortos', 'Dinero en un día', 'Dinero en 5 días'],
        unit: 'euros',
    },
    hi: {
        text: 'लियो रोज़ 4 घंटे कुत्ते घुमाता है, हमेशा एक साथ 3 कुत्ते। 30 मिनट घुमाने के हर कुत्ते के 15 रुपये और 60 मिनट के 20 रुपये मिलते हैं। रोज़ 6 कुत्ते लंबी सैर पर जाते हैं और बाकी सब छोटी सैर पर। 5 दिनों में उसे कितने रुपये मिलते हैं?',
        steps: ['एक दिन के मिनट', 'लंबी सैर के रुपये', 'लंबी सैर के मिनट', 'बचे हुए मिनट', 'छोटी सैर वाले कुत्ते', 'छोटी सैर के रुपये', 'एक दिन के रुपये', '5 दिनों के रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Leo plimbă câini 4 ore pe zi, mereu câte 3 odată. O plimbare de 30 de minute costă 15 lei pentru fiecare câine. Una de 60 de minute costă 20 de lei pentru fiecare câine. În fiecare zi, 6 câini fac plimbarea lungă, iar toți ceilalți o fac pe cea scurtă. Câți lei primește în 5 zile?',
        steps: ['Minutele dintr-o zi', 'Banii pe plimbările lungi', 'Minutele plimbărilor lungi', 'Minutele rămase', 'Câinii cu plimbare scurtă', 'Banii pe plimbările scurte', 'Banii dintr-o zi', 'Banii din 5 zile'],
        unit: 'lei',
    },
    de: {
        text: 'Leo führt 4 Stunden am Tag Hunde aus, immer 3 Hunde auf einmal. Ein Spaziergang von 30 Minuten kostet 15 Euro für jeden Hund. Ein Spaziergang von 60 Minuten kostet 20 Euro für jeden Hund. Jeden Tag machen 6 Hunde den langen Spaziergang und alle anderen den kurzen. Wie viel Geld bekommt er in 5 Tagen?',
        steps: ['Minuten am Tag', 'Geld für die langen Spaziergänge', 'Minuten für die langen Spaziergänge', 'Minuten, die übrig sind', 'Hunde auf kurzen Spaziergängen', 'Geld für die kurzen Spaziergänge', 'Geld an einem Tag', 'Geld in 5 Tagen'],
        unit: 'Euro',
    },
};
