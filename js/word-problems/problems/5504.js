// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5504.
export default {
    sums: ['20 + 10 = 30', '40 + 20 = 60', '60 - 30 = 30'],
    en: {
        text: 'In the morning a baker bakes 20 cakes and 40 rolls. In the afternoon the baker bakes 10 cakes and 20 rolls. How many more rolls than cakes are there?',
        steps: ['All the cakes', 'All the rolls', 'The difference'],
        unit: 'rolls',
    },
    zh: {
        text: '早上面包师烤了20个蛋糕和40个小面包，下午烤了10个蛋糕和20个小面包。小面包比蛋糕多多少个？',
        steps: ['所有的蛋糕', '所有的小面包', '相差多少'],
        unit: '个小面包',
    },
    es: {
        text: 'Por la mañana un panadero hace 20 pasteles y 40 panecillos. Por la tarde hace 10 pasteles y 20 panecillos. ¿Cuántos panecillos más que pasteles hay?',
        steps: ['Todos los pasteles', 'Todos los panecillos', 'La diferencia'],
        unit: 'panecillos',
    },
    hi: {
        text: 'सुबह एक बेकरी वाला 20 केक और 40 बन बनाता है। दोपहर में वह 10 केक और 20 बन बनाता है। केक से कितने ज़्यादा बन हैं?',
        steps: ['सारे केक', 'सारे बन', 'दोनों का अंतर'],
        unit: 'बन',
    },
    ro: {
        text: 'Dimineața un brutar face 20 de prăjituri și 40 de chifle. După-amiaza face 10 prăjituri și 20 de chifle. Cu câte chifle sunt mai multe decât prăjituri?',
        steps: ['Toate prăjiturile', 'Toate chiflele', 'Diferența'],
        unit: 'chifle',
    },
    de: {
        text: 'Am Morgen backt ein Bäcker 20 Kuchen und 40 Brötchen. Am Nachmittag backt er 10 Kuchen und 20 Brötchen. Wie viele Brötchen mehr als Kuchen sind es?',
        steps: ['Alle Kuchen', 'Alle Brötchen', 'Der Unterschied'],
        unit: 'Brötchen',
    },
};
