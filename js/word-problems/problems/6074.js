// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6074.
export default {
    sums: ['35 : 5 x 3 = 21', '35 - 21 = 14', '10 x 3 = 30', '30 - 10 = 20', '14 + 20 = 34'],
    en: {
        text: 'A school has 35 lamps on the ground floor, and 3/5 of them are broken. On the first floor, 10 lamps are broken. That is 1/3 of all the lamps on the first floor. How many lamps still work on both floors together?',
        steps: ['Broken on the ground floor', 'Working on the ground floor', 'All the lamps on the first floor', 'Working on the first floor', 'Both floors together'],
        unit: 'lamps',
    },
    zh: {
        text: '一所学校的一楼有35盏灯，其中3/5坏了。二楼有10盏灯坏了，占二楼所有灯的1/3。两层楼一共还有多少盏灯能亮？',
        steps: ['一楼坏了的灯', '一楼能亮的灯', '二楼所有的灯', '二楼能亮的灯', '两层楼一共'],
        unit: '盏灯',
    },
    es: {
        text: 'Un colegio tiene 35 lámparas en la planta baja y 3/5 de ellas están rotas. En el primer piso hay 10 lámparas rotas. Eso es 1/3 de todas las lámparas del primer piso. ¿Cuántas lámparas funcionan todavía en las dos plantas?',
        steps: ['Rotas en la planta baja', 'Funcionan en la planta baja', 'Todas las del primer piso', 'Funcionan en el primer piso', 'Las dos plantas juntas'],
        unit: 'lámparas',
    },
    hi: {
        text: 'एक स्कूल की निचली मंज़िल पर 35 बत्तियाँ हैं और उनमें से 3/5 खराब हैं। ऊपर की मंज़िल पर 10 बत्तियाँ खराब हैं। यह ऊपर की सारी बत्तियों का 1/3 है। दोनों मंज़िलों पर कुल कितनी बत्तियाँ अब भी जलती हैं?',
        steps: ['नीचे की खराब बत्तियाँ', 'नीचे की ठीक बत्तियाँ', 'ऊपर की सारी बत्तियाँ', 'ऊपर की ठीक बत्तियाँ', 'दोनों मंज़िलें मिलाकर'],
        unit: 'बत्तियाँ',
    },
    ro: {
        text: 'O școală are 35 de lămpi la parter, iar 3/5 dintre ele sunt stricate. La etaj sunt stricate 10 lămpi. Asta înseamnă 1/3 din toate lămpile de la etaj. Câte lămpi mai funcționează în total, la parter și la etaj?',
        steps: ['Stricate la parter', 'Bune la parter', 'Toate lămpile de la etaj', 'Bune la etaj', 'Parterul și etajul împreună'],
        unit: 'lămpi',
    },
    de: {
        text: 'Eine Schule hat 35 Lampen im Erdgeschoss, und 3/5 davon sind kaputt. Im ersten Stock sind 10 Lampen kaputt. Das ist 1/3 aller Lampen im ersten Stock. Wie viele Lampen funktionieren in beiden Stockwerken zusammen noch?',
        steps: ['Kaputte im Erdgeschoss', 'Gute im Erdgeschoss', 'Alle Lampen im ersten Stock', 'Gute im ersten Stock', 'Beide Stockwerke zusammen'],
        unit: 'Lampen',
    },
};
