// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4931.
export default {
    sums: ['2 x 20 = 40', '20 x 20 : 100 = 4', '20 - 4 = 16', '2 x 16 = 32', '20 + 32 = 52', '3 x 52 = 156', '40 + 156 = 196'],
    en: {
        text: 'Tom plants 20 trees a day. For the first 2 days he works alone. For the next 3 days his 2 brothers help him. Each brother plants 20% fewer trees a day than Tom. How many trees do they plant in total?',
        steps: ['Trees in the first 2 days', '20% of Tom\'s trees', 'Trees one brother plants a day', 'Trees both brothers plant a day', 'All three in one day', 'All three in 3 days', 'All the trees'],
        unit: 'trees',
    },
    zh: {
        text: '汤姆每天种20棵树。前2天他一个人种，后3天他的2个兄弟来帮忙。每个兄弟每天种的树比汤姆少20%。他们一共种了多少棵树？',
        steps: ['前2天种的树', '汤姆种的树的20%', '一个兄弟每天种的树', '两个兄弟每天种的树', '三个人一天种的树', '三个人3天种的树', '所有的树'],
        unit: '棵树',
    },
    es: {
        text: 'Tom planta 20 árboles al día. Los primeros 2 días trabaja solo. Los 3 días siguientes le ayudan sus 2 hermanos. Cada hermano planta un 20% menos de árboles al día que Tom. ¿Cuántos árboles plantan en total?',
        steps: ['Árboles de los primeros 2 días', 'El 20% de los árboles de Tom', 'Árboles de un hermano al día', 'Árboles de los dos hermanos al día', 'Los tres en un día', 'Los tres en 3 días', 'Todos los árboles'],
        unit: 'árboles',
    },
    hi: {
        text: 'टॉम रोज़ 20 पेड़ लगाता है। पहले 2 दिन वह अकेला काम करता है। अगले 3 दिन उसके 2 भाई मदद करते हैं। हर भाई रोज़ टॉम से 20% कम पेड़ लगाता है। वे कुल कितने पेड़ लगाते हैं?',
        steps: ['पहले 2 दिन के पेड़', 'टॉम के पेड़ों का 20%', 'एक भाई के रोज़ के पेड़', 'दोनों भाइयों के रोज़ के पेड़', 'तीनों एक दिन में', 'तीनों 3 दिन में', 'सारे पेड़'],
        unit: 'पेड़',
    },
    ro: {
        text: 'Tom plantează 20 de copaci pe zi. În primele 2 zile lucrează singur. În următoarele 3 zile îl ajută cei 2 frați ai lui. Fiecare frate plantează cu 20% mai puțini copaci pe zi decât Tom. Câți copaci plantează în total?',
        steps: ['Copacii din primele 2 zile', '20% din copacii lui Tom', 'Copacii unui frate pe zi', 'Copacii celor doi frați pe zi', 'Toți trei într-o zi', 'Toți trei în 3 zile', 'Toți copacii'],
        unit: 'copaci',
    },
    de: {
        text: 'Tom pflanzt 20 Bäume am Tag. Die ersten 2 Tage arbeitet er allein. An den nächsten 3 Tagen helfen ihm seine 2 Brüder. Jeder Bruder pflanzt am Tag 20% weniger Bäume als Tom. Wie viele Bäume pflanzen sie insgesamt?',
        steps: ['Bäume an den ersten 2 Tagen', '20% von Toms Bäumen', 'Bäume, die ein Bruder am Tag pflanzt', 'Bäume, die beide Brüder am Tag pflanzen', 'Alle drei an einem Tag', 'Alle drei in 3 Tagen', 'Alle Bäume'],
        unit: 'Bäume',
    },
};
