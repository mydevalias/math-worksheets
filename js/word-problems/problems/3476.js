// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3476.
export default {
    sums: ['12 + 5 = 17', '12 - 4 = 8', '17 + 8 = 25'],
    en: {
        text: 'Mia has 12 books. Eva has 5 books more than Mia. Ana has 4 books fewer than Mia. How many books do Eva and Ana have together?',
        steps: ['Books Eva has', 'Books Ana has', 'Eva and Ana together'],
        unit: 'books',
    },
    zh: {
        text: '米娅有12本书，伊娃比米娅多5本，安娜比米娅少4本。伊娃和安娜一共有多少本书？',
        steps: ['伊娃的书', '安娜的书', '伊娃和安娜一共'],
        unit: '本书',
    },
    es: {
        text: 'Mia tiene 12 libros. Eva tiene 5 libros más que Mia. Ana tiene 4 libros menos que Mia. ¿Cuántos libros tienen Eva y Ana juntas?',
        steps: ['Libros de Eva', 'Libros de Ana', 'Eva y Ana juntas'],
        unit: 'libros',
    },
    hi: {
        text: 'मिया के पास 12 किताबें हैं। ईवा के पास मिया से 5 किताबें ज़्यादा हैं। आना के पास मिया से 4 किताबें कम हैं। ईवा और आना के पास मिलाकर कितनी किताबें हैं?',
        steps: ['ईवा की किताबें', 'आना की किताबें', 'ईवा और आना मिलाकर'],
        unit: 'किताबें',
    },
    ro: {
        text: 'Mia are 12 cărți. Eva are cu 5 cărți mai mult decât Mia. Ana are cu 4 cărți mai puțin decât Mia. Câte cărți au Eva și Ana împreună?',
        steps: ['Cărțile Evei', 'Cărțile Anei', 'Eva și Ana împreună'],
        unit: 'cărți',
    },
    de: {
        text: 'Mia hat 12 Bücher. Eva hat 5 Bücher mehr als Mia. Ana hat 4 Bücher weniger als Mia. Wie viele Bücher haben Eva und Ana zusammen?',
        steps: ['Bücher von Eva', 'Bücher von Ana', 'Eva und Ana zusammen'],
        unit: 'Bücher',
    },
};
