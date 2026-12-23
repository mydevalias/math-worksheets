// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1213.
export default {
    sums: ['4 x 24 = 96', '2 x 4 = 8', '8 - 1 = 7', '7 x 24 = 168', '96 + 168 = 264'],
    en: {
        text: 'Max buys 4 boxes of crackers with 24 crackers in each. The number of boxes Tom buys is 1 less than twice the number Max buys. How many crackers do they buy in total?',
        steps: ['Crackers Max buys', 'Twice as many boxes', 'Boxes Tom buys', 'Crackers Tom buys', 'Both together'],
        unit: 'crackers',
    },
    zh: {
        text: '马克斯买了4盒饼干，每盒24块。汤姆买的盒数比马克斯的两倍少1盒。他们一共买了多少块饼干？',
        steps: ['马克斯买的饼干', '盒数的两倍', '汤姆买的盒数', '汤姆买的饼干', '两人一共'],
        unit: '块饼干',
    },
    es: {
        text: 'Max compra 4 cajas de galletas con 24 en cada una. Las cajas que compra Tom son 1 menos que el doble de las de Max. ¿Cuántas galletas compran en total?',
        steps: ['Galletas de Max', 'El doble de cajas', 'Cajas de Tom', 'Galletas de Tom', 'Los dos juntos'],
        unit: 'galletas',
    },
    hi: {
        text: 'मैक्स 24-24 बिस्कुट के 4 डिब्बे खरीदता है। टॉम के डिब्बे मैक्स के डिब्बों के दुगुने से 1 कम हैं। वे कुल कितने बिस्कुट खरीदते हैं?',
        steps: ['मैक्स के बिस्कुट', 'डिब्बों का दुगुना', 'टॉम के डिब्बे', 'टॉम के बिस्कुट', 'दोनों मिलाकर'],
        unit: 'बिस्कुट',
    },
    ro: {
        text: 'Max cumpără 4 cutii cu câte 24 de biscuiți. Cutiile lui Tom sunt cu 1 mai puține decât dublul cutiilor lui Max. Câți biscuiți cumpără în total?',
        steps: ['Biscuiții lui Max', 'Dublul cutiilor', 'Cutiile lui Tom', 'Biscuiții lui Tom', 'Amândoi împreună'],
        unit: 'biscuiți',
    },
    de: {
        text: 'Max kauft 4 Schachteln mit je 24 Crackern. Die Zahl der Schachteln, die Tom kauft, ist um 1 kleiner als das Doppelte der Schachteln von Max. Wie viele Cracker kaufen sie insgesamt?',
        steps: ['Cracker von Max', 'Doppelt so viele Schachteln', 'Schachteln von Tom', 'Cracker von Tom', 'Beide zusammen'],
        unit: 'Cracker',
    },
};
