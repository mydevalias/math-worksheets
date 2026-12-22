// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5610.
export default {
    sums: ['2 x 7 = 14', '14 x 4 = 56', '56 : 40 x 100 = 140', '140 - 56 = 84', '84 : 7 = 12'],
    en: {
        text: 'Tom plays a long game for 4 hours a day. A week has 7 days. After 2 weeks he has finished 40% of the game. From now on he plays 7 hours a day. How many more days does he need to finish it?',
        steps: ['Days in 2 weeks', 'Hours he has played', 'Hours for the whole game: 100%', 'Hours that are left', 'Days he still needs'],
        unit: 'days',
    },
    zh: {
        text: '汤姆玩一个很长的游戏，每天玩4个小时。一周有7天。2周后他完成了游戏的40%。从现在起他每天玩7个小时。他还需要多少天才能玩完？',
        steps: ['2周的天数', '已经玩的小时数', '整个游戏的小时数：100%', '剩下的小时数', '还需要的天数'],
        unit: '天',
    },
    es: {
        text: 'Tom juega 4 horas al día a un juego muy largo. Una semana tiene 7 días. Después de 2 semanas ha terminado el 40% del juego. Desde ahora juega 7 horas al día. ¿Cuántos días más necesita para terminarlo?',
        steps: ['Días en 2 semanas', 'Horas que ha jugado', 'Horas de todo el juego: 100%', 'Horas que faltan', 'Días que todavía necesita'],
        unit: 'días',
    },
    hi: {
        text: 'टॉम एक लंबा खेल रोज़ 4 घंटे खेलता है। एक हफ़्ते में 7 दिन होते हैं। 2 हफ़्ते बाद उसने खेल का 40% पूरा कर लिया है। अब से वह रोज़ 7 घंटे खेलता है। खेल पूरा करने में उसे और कितने दिन लगेंगे?',
        steps: ['2 हफ़्तों के दिन', 'खेले हुए घंटे', 'पूरे खेल के घंटे: 100%', 'बाकी घंटे', 'और इतने दिन चाहिए'],
        unit: 'दिन',
    },
    ro: {
        text: 'Tom joacă un joc lung câte 4 ore pe zi. O săptămână are 7 zile. După 2 săptămâni a terminat 40% din joc. De acum joacă 7 ore pe zi. De câte zile mai are nevoie ca să-l termine?',
        steps: ['Zilele din 2 săptămâni', 'Orele jucate', 'Orele pentru tot jocul: 100%', 'Orele rămase', 'Zilele de care mai are nevoie'],
        unit: 'zile',
    },
    de: {
        text: 'Tom spielt 4 Stunden am Tag ein langes Spiel. Eine Woche hat 7 Tage. Nach 2 Wochen hat er 40% des Spiels geschafft. Ab jetzt spielt er 7 Stunden am Tag. Wie viele Tage braucht er noch, um es zu beenden?',
        steps: ['Tage in 2 Wochen', 'Stunden, die er gespielt hat', 'Stunden für das ganze Spiel: 100%', 'Stunden, die übrig sind', 'Tage, die er noch braucht'],
        unit: 'Tage',
    },
};
