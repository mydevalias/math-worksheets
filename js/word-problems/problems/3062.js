// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3062.
export default {
    sums: ['35 + 5 = 40', '35 + 40 = 75', '75 x 10 = 750', '750 : 5 x 4 = 600', '750 - 600 = 150'],
    en: {
        text: 'Mia earns 10 dollars an hour. In the first month she works 35 hours. In the second month she works 5 hours more. She spends 4/5 of all the money and saves the rest. How much does she save?',
        steps: ['Hours in the second month', 'Hours in both months', 'Money she earns', 'Money she spends', 'Money she saves'],
        unit: 'dollars',
    },
    zh: {
        text: '米娅每小时赚10元。第一个月她工作35个小时，第二个月多工作5个小时。她花掉所有钱的4/5，其余的存起来。她存了多少钱？',
        steps: ['第二个月的小时数', '两个月的小时数', '赚的钱', '花掉的钱', '存起来的钱'],
        unit: '元',
    },
    es: {
        text: 'Mia gana 10 euros por hora. El primer mes trabaja 35 horas. El segundo mes trabaja 5 horas más. Gasta 4/5 de todo el dinero y ahorra el resto. ¿Cuánto ahorra?',
        steps: ['Horas del segundo mes', 'Horas de los dos meses', 'Dinero que gana', 'Dinero que gasta', 'Dinero que ahorra'],
        unit: 'euros',
    },
    hi: {
        text: 'मिया एक घंटे के 10 रुपये कमाती है। पहले महीने वह 35 घंटे काम करती है। दूसरे महीने वह 5 घंटे ज़्यादा काम करती है। वह सारे रुपयों का 4/5 खर्च करती है और बाकी बचाती है। वह कितने रुपये बचाती है?',
        steps: ['दूसरे महीने के घंटे', 'दोनों महीनों के घंटे', 'कमाए हुए रुपये', 'खर्च किए रुपये', 'बचाए हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Mia câștigă 10 lei pe oră. În prima lună lucrează 35 de ore. În a doua lună lucrează cu 5 ore mai mult. Cheltuiește 4/5 din toți banii și economisește restul. Câți lei economisește?',
        steps: ['Orele din a doua lună', 'Orele din ambele luni', 'Banii câștigați', 'Banii cheltuiți', 'Banii economisiți'],
        unit: 'lei',
    },
    de: {
        text: 'Mia verdient 10 Euro pro Stunde. Im ersten Monat arbeitet sie 35 Stunden. Im zweiten Monat arbeitet sie 5 Stunden mehr. Sie gibt 4/5 vom ganzen Geld aus und spart den Rest. Wie viel spart sie?',
        steps: ['Stunden im zweiten Monat', 'Stunden in beiden Monaten', 'Verdientes Geld', 'Ausgegebenes Geld', 'Gespartes Geld'],
        unit: 'Euro',
    },
};
