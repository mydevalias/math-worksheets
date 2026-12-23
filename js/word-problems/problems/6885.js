// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6885.
export default {
    sums: ['24 : 2 = 12', '12 : 3 = 4', '12 - 4 = 8', '4 x 2 = 8', '8 x 3 = 24', '8 + 24 = 32'],
    en: {
        text: 'A shop has 24 dresses. Half of them have pockets. One third of the dresses with pockets have 2 pockets each, and the rest have 3 pockets each. How many pockets are there in total?',
        steps: ['Dresses with pockets', 'Dresses with 2 pockets', 'Dresses with 3 pockets', 'Pockets on the first ones', 'Pockets on the others', 'All the pockets'],
        unit: 'pockets',
    },
    zh: {
        text: '一家商店有24条裙子，一半有口袋。有口袋的裙子里，三分之一每条有2个口袋，其余的每条有3个口袋。一共有多少个口袋？',
        steps: ['有口袋的裙子', '有2个口袋的裙子', '有3个口袋的裙子', '前一种裙子的口袋', '后一种裙子的口袋', '所有的口袋'],
        unit: '个口袋',
    },
    es: {
        text: 'Una tienda tiene 24 vestidos. La mitad tiene bolsillos. Un tercio de los vestidos con bolsillos tiene 2 bolsillos cada uno, y el resto tiene 3 cada uno. ¿Cuántos bolsillos hay en total?',
        steps: ['Vestidos con bolsillos', 'Vestidos con 2 bolsillos', 'Vestidos con 3 bolsillos', 'Bolsillos de los primeros', 'Bolsillos de los otros', 'Todos los bolsillos'],
        unit: 'bolsillos',
    },
    hi: {
        text: 'एक दुकान में 24 कुर्ते हैं। उनमें से आधों में जेबें हैं। जेब वाले कुर्तों के एक तिहाई में 2-2 जेबें हैं और बाकी में 3-3 जेबें हैं। कुल कितनी जेबें हैं?',
        steps: ['जेब वाले कुर्ते', '2 जेबों वाले कुर्ते', '3 जेबों वाले कुर्ते', 'पहले वालों की जेबें', 'बाकी की जेबें', 'सारी जेबें'],
        unit: 'जेबें',
    },
    ro: {
        text: 'Un magazin are 24 de rochii. Jumătate dintre ele au buzunare. O treime din rochiile cu buzunare au câte 2 buzunare, iar restul au câte 3. Câte buzunare sunt în total?',
        steps: ['Rochiile cu buzunare', 'Rochiile cu 2 buzunare', 'Rochiile cu 3 buzunare', 'Buzunarele primelor rochii', 'Buzunarele celorlalte', 'Toate buzunarele'],
        unit: 'buzunare',
    },
    de: {
        text: 'Ein Laden hat 24 Kleider. Die Hälfte davon hat Taschen. Ein Drittel der Kleider mit Taschen hat je 2 Taschen, und der Rest hat je 3 Taschen. Wie viele Taschen sind es insgesamt?',
        steps: ['Kleider mit Taschen', 'Kleider mit 2 Taschen', 'Kleider mit 3 Taschen', 'Taschen an den ersten Kleidern', 'Taschen an den anderen Kleidern', 'Alle Taschen'],
        unit: 'Taschen',
    },
};
