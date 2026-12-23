// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5161.
export default {
    sums: ['3 x 20 = 60', '60 - 20 = 40', '4 x 10 = 40', '40 - 10 = 30', '40 + 30 = 70'],
    en: {
        text: 'Mia buys 20 ducks and 10 geese. Ben buys 3 times as many ducks and 4 times as many geese as Mia. How many more birds does Ben buy than Mia?',
        steps: ['Ducks Ben buys', 'Difference in ducks', 'Geese Ben buys', 'Difference in geese', 'Both together'],
        unit: 'birds',
    },
    zh: {
        text: '米娅买了20只鸭和10只鹅。本买的鸭是米娅的3倍，买的鹅是米娅的4倍。鸭和鹅加起来，本比米娅多买多少只？',
        steps: ['本买的鸭', '鸭相差多少', '本买的鹅', '鹅相差多少', '一共'],
        unit: '只',
    },
    es: {
        text: 'Mia compra 20 patos y 10 gansos. Ben compra 3 veces más patos y 4 veces más gansos que Mia. ¿Cuántas aves más que Mia compra Ben?',
        steps: ['Patos de Ben', 'Diferencia de patos', 'Gansos de Ben', 'Diferencia de gansos', 'Las dos diferencias juntas'],
        unit: 'aves',
    },
    hi: {
        text: 'मिया 20 बत्तखें और 10 हंस खरीदती है। बेन मिया की 3 गुना बत्तखें और 4 गुना हंस खरीदता है। बेन मिया से कितने ज़्यादा पक्षी खरीदता है?',
        steps: ['बेन की बत्तखें', 'बत्तखों का अंतर', 'बेन के हंस', 'हंसों का अंतर', 'दोनों मिलाकर'],
        unit: 'पक्षी',
    },
    ro: {
        text: 'Mia cumpără 20 de rațe și 10 gâște. Ben cumpără de 3 ori mai multe rațe și de 4 ori mai multe gâște decât Mia. Cu câte păsări cumpără Ben mai mult decât Mia?',
        steps: ['Rațele lui Ben', 'Diferența la rațe', 'Gâștele lui Ben', 'Diferența la gâște', 'Amândouă împreună'],
        unit: 'păsări',
    },
    de: {
        text: 'Mia kauft 20 Enten und 10 Gänse. Ben kauft 3-mal so viele Enten und 4-mal so viele Gänse wie Mia. Wie viele Vögel kauft Ben mehr als Mia?',
        steps: ['Enten von Ben', 'Unterschied bei den Enten', 'Gänse von Ben', 'Unterschied bei den Gänsen', 'Beides zusammen'],
        unit: 'Vögel',
    },
};
