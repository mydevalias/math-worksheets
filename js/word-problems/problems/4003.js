// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4003.
export default {
    sums: ['1000 : 500 = 2', '24 : 6 = 4', '4 x 2 = 8', '2 x 7 = 14', '14 x 8 = 112'],
    en: {
        text: 'A machine in a zoo gives a hippo 1000 grams of food every 6 hours, day and night. A day has 24 hours and a week has 7 days. One bag has 500 grams. How many bags does the machine need for 2 weeks?',
        steps: ['Bags for one time', 'Times in a day', 'Bags in a day', 'Days in 2 weeks', 'Bags in 2 weeks'],
        unit: 'bags',
    },
    zh: {
        text: '动物园里的一台机器日夜工作，每6个小时给河马1000克食物。一天有24个小时，一周有7天。一袋食物500克。2周需要多少袋？',
        steps: ['一次用的袋数', '一天几次', '一天用的袋数', '2周的天数', '2周用的袋数'],
        unit: '袋',
    },
    es: {
        text: 'Una máquina del zoo da a un hipopótamo 1000 gramos de comida cada 6 horas, día y noche. Un día tiene 24 horas y una semana tiene 7 días. Una bolsa tiene 500 gramos. ¿Cuántas bolsas necesita la máquina para 2 semanas?',
        steps: ['Bolsas para una vez', 'Veces al día', 'Bolsas al día', 'Días en 2 semanas', 'Bolsas en 2 semanas'],
        unit: 'bolsas',
    },
    hi: {
        text: 'चिड़ियाघर की एक मशीन दिन-रात हर 6 घंटे में दरियाई घोड़े को 1000 ग्राम खाना देती है। एक दिन में 24 घंटे और एक हफ़्ते में 7 दिन होते हैं। एक पैकेट में 500 ग्राम है। 2 हफ़्तों के लिए कितने पैकेट चाहिए?',
        steps: ['एक बार के पैकेट', 'दिन में कितनी बार', 'एक दिन के पैकेट', '2 हफ़्तों के दिन', '2 हफ़्तों के पैकेट'],
        unit: 'पैकेट',
    },
    ro: {
        text: 'Un aparat de la zoo îi dă unui hipopotam 1000 de grame de hrană la fiecare 6 ore, zi și noapte. O zi are 24 de ore, iar o săptămână are 7 zile. O pungă are 500 de grame. De câte pungi este nevoie pentru 2 săptămâni?',
        steps: ['Pungile pentru o dată', 'De câte ori pe zi', 'Pungile pe zi', 'Zilele din 2 săptămâni', 'Pungile din 2 săptămâni'],
        unit: 'pungi',
    },
    de: {
        text: 'Eine Maschine im Zoo gibt einem Nilpferd Tag und Nacht alle 6 Stunden 1000 Gramm Futter. Ein Tag hat 24 Stunden und eine Woche 7 Tage. Ein Beutel hat 500 Gramm. Wie viele Beutel braucht man für 2 Wochen?',
        steps: ['Beutel für ein Mal', 'Wie oft am Tag', 'Beutel am Tag', 'Tage in 2 Wochen', 'Beutel in 2 Wochen'],
        unit: 'Beutel',
    },
};
