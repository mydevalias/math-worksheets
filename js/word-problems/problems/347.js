// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 347.
export default {
    sums: ['2 x 3 x 2 = 12', '5 x 2 = 10', '4 x 2 = 8', '12 + 10 + 8 = 30', '30 : 2 = 15'],
    en: {
        text: 'Mia paints 4 walls. All the walls are 2 m high. Two of them are 3 m wide, one is 5 m wide and one is 4 m wide. One can of paint is enough for 2 square metres. How many cans does she need?',
        steps: ['Square metres of the two equal walls', 'The wall of 5 m', 'The wall of 4 m', 'All the walls', '2 square metres for one can'],
        unit: 'cans',
    },
    zh: {
        text: '米娅要刷4面墙，每面墙高2米。其中两面宽3米，一面宽5米，一面宽4米。一罐油漆能刷2平方米。她需要多少罐油漆？',
        steps: ['两面一样的墙的平方米', '5米宽的墙', '4米宽的墙', '所有的墙', '一罐刷2平方米'],
        unit: '罐',
    },
    es: {
        text: 'Mia pinta 4 paredes. Todas miden 2 m de alto. Dos miden 3 m de ancho, una mide 5 m y otra mide 4 m. Un bote de pintura alcanza para 2 metros cuadrados. ¿Cuántos botes necesita?',
        steps: ['Metros cuadrados de las dos iguales', 'La pared de 5 m', 'La pared de 4 m', 'Todas las paredes', '2 metros cuadrados por bote'],
        unit: 'botes',
    },
    hi: {
        text: 'मिया 4 दीवारें रंगती है। सब दीवारें 2 मीटर ऊँची हैं। दो दीवारें 3 मीटर चौड़ी, एक 5 मीटर और एक 4 मीटर चौड़ी है। रंग का एक डिब्बा 2 वर्ग मीटर के लिए काफ़ी है। उसे कितने डिब्बे चाहिए?',
        steps: ['दो बराबर दीवारों के वर्ग मीटर', '5 मीटर वाली दीवार', '4 मीटर वाली दीवार', 'सारी दीवारें', 'एक डिब्बे से 2 वर्ग मीटर'],
        unit: 'डिब्बे',
    },
    ro: {
        text: 'Mia vopsește 4 pereți. Toți au înălțimea de 2 m. Doi au lățimea de 3 m, unul de 5 m și unul de 4 m. O cutie de vopsea ajunge pentru 2 metri pătrați. De câte cutii are nevoie?',
        steps: ['Metrii pătrați ai celor doi pereți egali', 'Peretele de 5 m', 'Peretele de 4 m', 'Toți pereții', '2 metri pătrați la o cutie'],
        unit: 'cutii',
    },
    de: {
        text: 'Mia streicht 4 Wände. Alle Wände sind 2 m hoch. Zwei davon sind 3 m breit, eine ist 5 m breit und eine ist 4 m breit. Eine Dose Farbe reicht für 2 Quadratmeter. Wie viele Dosen braucht sie?',
        steps: ['Quadratmeter der zwei gleichen Wände', 'Die Wand mit 5 m', 'Die Wand mit 4 m', 'Alle Wände', '2 Quadratmeter für eine Dose'],
        unit: 'Dosen',
    },
};
