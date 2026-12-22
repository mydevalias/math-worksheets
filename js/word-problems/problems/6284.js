// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6284.
export default {
    sums: ['2 x 100 = 200', '120 x 30 : 100 = 36', '120 + 36 = 156', '6 x 80 = 480', '200 + 156 + 480 = 836'],
    en: {
        text: 'Sam pays for an evening out. He buys 2 tickets for 100 dollars each. Dinner costs 120 dollars, and he adds a 30% tip. He also rents a car for 6 hours at 80 dollars an hour. How much does he pay in total?',
        steps: ['The tickets', 'The tip: 30%', 'Dinner with the tip', 'The car', 'Everything together'],
        unit: 'dollars',
    },
    zh: {
        text: '萨姆安排了一个晚上的活动。他买了2张票，每张100元。晚餐120元，他又给了30%的小费。他还租了6个小时的车，每小时80元。他一共付了多少钱？',
        steps: ['票的钱', '小费：30%', '晚餐加小费', '租车的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'Sam paga una noche especial. Compra 2 entradas de 100 euros cada una. La cena cuesta 120 euros y deja un 30% de propina. También alquila un coche 6 horas a 80 euros la hora. ¿Cuánto paga en total?',
        steps: ['Las entradas', 'La propina: 30%', 'La cena con la propina', 'El coche', 'Todo junto'],
        unit: 'euros',
    },
    hi: {
        text: 'सैम एक खास शाम का खर्च उठाता है। वह 100-100 रुपये के 2 टिकट खरीदता है। खाना 120 रुपये का है और वह 30% बख्शीश देता है। वह 6 घंटे के लिए एक गाड़ी भी लेता है, 80 रुपये प्रति घंटा। वह कुल कितने रुपये देता है?',
        steps: ['टिकटों का दाम', 'बख्शीश: 30%', 'खाना और बख्शीश', 'गाड़ी का किराया', 'सब मिलाकर'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Sam plătește o seară în oraș. Cumpără 2 bilete cu câte 100 de lei. Cina costă 120 de lei, iar el lasă un bacșiș de 30%. Închiriază și o mașină pentru 6 ore, cu 80 de lei pe oră. Câți lei plătește în total?',
        steps: ['Biletele', 'Bacșișul: 30%', 'Cina cu bacșiș', 'Mașina', 'Totul împreună'],
        unit: 'lei',
    },
    de: {
        text: 'Sam bezahlt einen Abend in der Stadt. Er kauft 2 Karten für je 100 Euro. Das Essen kostet 120 Euro, und er gibt 30% Trinkgeld dazu. Er mietet auch ein Auto für 6 Stunden zu 80 Euro pro Stunde. Wie viel bezahlt er insgesamt?',
        steps: ['Die Karten', 'Das Trinkgeld: 30%', 'Essen mit Trinkgeld', 'Das Auto', 'Alles zusammen'],
        unit: 'Euro',
    },
};
