// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 7370.
export default {
    sums: ['4 + 6 = 10', '15 - 10 = 5'],
    en: {
        text: 'A rabbit eats 4 carrots on Tuesday and 6 on Wednesday. From Tuesday to Thursday it eats 15 carrots in total. How many does it eat on Thursday?',
        steps: ['Tuesday and Wednesday', 'Carrots on Thursday'],
        unit: 'carrots',
    },
    zh: {
        text: '兔子星期二吃了4根胡萝卜，星期三吃了6根。从星期二到星期四一共吃了15根。星期四吃了多少根？',
        steps: ['星期二和星期三', '星期四吃的'],
        unit: '根胡萝卜',
    },
    es: {
        text: 'Un conejo come 4 zanahorias el martes y 6 el miércoles. De martes a jueves come 15 en total. ¿Cuántas come el jueves?',
        steps: ['Martes y miércoles', 'Zanahorias del jueves'],
        unit: 'zanahorias',
    },
    hi: {
        text: 'एक खरगोश मंगलवार को 4 और बुधवार को 6 गाजर खाता है। मंगलवार से गुरुवार तक वह कुल 15 गाजर खाता है। गुरुवार को वह कितनी गाजर खाता है?',
        steps: ['मंगलवार और बुधवार', 'गुरुवार की गाजर'],
        unit: 'गाजर',
    },
    ro: {
        text: 'Un iepure mănâncă 4 morcovi marți și 6 miercuri. De marți până joi mănâncă 15 în total. Câți morcovi mănâncă joi?',
        steps: ['Marți și miercuri', 'Morcovii de joi'],
        unit: 'morcovi',
    },
    de: {
        text: 'Ein Hase frisst am Dienstag 4 Möhren und am Mittwoch 6. Von Dienstag bis Donnerstag frisst er insgesamt 15. Wie viele frisst er am Donnerstag?',
        steps: ['Dienstag und Mittwoch', 'Möhren am Donnerstag'],
        unit: 'Möhren',
    },
};
