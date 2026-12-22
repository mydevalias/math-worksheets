// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6166.
export default {
    sums: ['13 + 8 + 18 + 12 = 51', '65 - 51 = 14'],
    en: {
        text: 'Eva collects 65 shells: 13 purple, 8 pink, 18 yellow and 12 blue. All the others are orange. How many shells are orange?',
        steps: ['Shells that are not orange', 'Take them away from all the shells'],
        unit: 'shells',
    },
    zh: {
        text: '伊娃收集了65个贝壳：13个紫色，8个粉色，18个黄色，12个蓝色，其余的都是橙色。橙色贝壳有多少个？',
        steps: ['不是橙色的贝壳', '从总数里减去它们'],
        unit: '个贝壳',
    },
    es: {
        text: 'Eva recoge 65 conchas: 13 moradas, 8 rosas, 18 amarillas y 12 azules. Todas las demás son naranjas. ¿Cuántas conchas son naranjas?',
        steps: ['Conchas que no son naranjas', 'Réstalas del total'],
        unit: 'conchas',
    },
    hi: {
        text: 'ईवा 65 सीपियाँ इकट्ठी करती है: 13 बैंगनी, 8 गुलाबी, 18 पीली और 12 नीली। बाकी सब नारंगी हैं। नारंगी सीपियाँ कितनी हैं?',
        steps: ['जो सीपियाँ नारंगी नहीं हैं', 'उन्हें कुल सीपियों में से घटाओ'],
        unit: 'सीपियाँ',
    },
    ro: {
        text: 'Eva adună 65 de scoici: 13 mov, 8 roz, 18 galbene și 12 albastre. Toate celelalte sunt portocalii. Câte scoici sunt portocalii?',
        steps: ['Scoicile care nu sunt portocalii', 'Scade-le din toate scoicile'],
        unit: 'scoici',
    },
    de: {
        text: 'Eva sammelt 65 Muscheln: 13 lila, 8 rosa, 18 gelbe und 12 blaue. Alle anderen sind orange. Wie viele Muscheln sind orange?',
        steps: ['Muscheln, die nicht orange sind', 'Von allen Muscheln abziehen'],
        unit: 'Muscheln',
    },
};
