// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3246.
export default {
    sums: ['30 x 90 = 2700', '2700 x 30 : 100 = 810', '2700 - 810 = 1890', '810 x 4 = 3240', '1890 x 5 = 9450', '3240 + 9450 = 12690'],
    en: {
        text: 'A tree has 30 branches, and each branch has 90 twigs. 30% of the twigs have 4 leaves each. All the other twigs have 5 leaves each. How many leaves are on the tree?',
        steps: ['All the twigs', 'Twigs with 4 leaves', 'Twigs with 5 leaves', 'Leaves on the first twigs', 'Leaves on the other twigs', 'All the leaves'],
        unit: 'leaves',
    },
    zh: {
        text: '一棵树有30根大树枝，每根大树枝上有90根小树枝。30%的小树枝各长4片叶子，其余的小树枝各长5片叶子。树上一共有多少片叶子？',
        steps: ['所有的小树枝', '长4片叶子的小树枝', '长5片叶子的小树枝', '前一种小树枝上的叶子', '后一种小树枝上的叶子', '所有的叶子'],
        unit: '片叶子',
    },
    es: {
        text: 'Un árbol tiene 30 ramas y cada rama tiene 90 ramitas. El 30% de las ramitas tiene 4 hojas cada una. Todas las demás tienen 5 hojas cada una. ¿Cuántas hojas hay en el árbol?',
        steps: ['Todas las ramitas', 'Ramitas con 4 hojas', 'Ramitas con 5 hojas', 'Hojas de las primeras', 'Hojas de las otras', 'Todas las hojas'],
        unit: 'hojas',
    },
    hi: {
        text: 'एक पेड़ की 30 डालियाँ हैं और हर डाली पर 90 टहनियाँ हैं। 30% टहनियों पर 4-4 पत्तियाँ हैं। बाकी सब टहनियों पर 5-5 पत्तियाँ हैं। पेड़ पर कुल कितनी पत्तियाँ हैं?',
        steps: ['सारी टहनियाँ', '4 पत्तियों वाली टहनियाँ', '5 पत्तियों वाली टहनियाँ', 'पहली वाली टहनियों की पत्तियाँ', 'बाकी टहनियों की पत्तियाँ', 'सारी पत्तियाँ'],
        unit: 'पत्तियाँ',
    },
    ro: {
        text: 'Un copac are 30 de crengi, iar fiecare creangă are 90 de rămurele. 30% din rămurele au câte 4 frunze. Toate celelalte au câte 5 frunze. Câte frunze sunt în copac?',
        steps: ['Toate rămurelele', 'Rămurelele cu 4 frunze', 'Rămurelele cu 5 frunze', 'Frunzele de pe primele rămurele', 'Frunzele de pe celelalte', 'Toate frunzele'],
        unit: 'frunze',
    },
    de: {
        text: 'Ein Baum hat 30 Äste, und jeder Ast hat 90 Zweige. 30% der Zweige haben je 4 Blätter. Alle anderen Zweige haben je 5 Blätter. Wie viele Blätter hat der Baum?',
        steps: ['Alle Zweige', 'Zweige mit 4 Blättern', 'Zweige mit 5 Blättern', 'Blätter an den ersten Zweigen', 'Blätter an den anderen Zweigen', 'Alle Blätter'],
        unit: 'Blätter',
    },
};
