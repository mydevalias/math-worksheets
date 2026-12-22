// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1115.
export default {
    sums: ['12 x 10 = 120', '12 x 1 = 12', '12 + 8 = 20', '120 - 20 = 100', '100 : 10 = 10'],
    en: {
        text: 'Max bakes 10 donuts a day for 12 days. Every day he eats 1 donut. At the end, Leo eats 8 donuts. Max puts the rest into boxes of 10. How many boxes does he fill?',
        steps: ['Donuts he bakes', 'Donuts Max eats', 'Donuts they both eat', 'Donuts that are left', '10 donuts fill one box'],
        unit: 'boxes',
    },
    zh: {
        text: '马克斯连续12天，每天做10个甜甜圈。他每天吃掉1个。最后利奥吃掉8个。马克斯把剩下的每10个装一盒。他能装满多少盒？',
        steps: ['做好的甜甜圈', '马克斯吃掉的', '两人一共吃掉的', '剩下的甜甜圈', '每10个装一盒'],
        unit: '盒',
    },
    es: {
        text: 'Max hace 10 rosquillas al día durante 12 días. Cada día se come 1. Al final, Leo se come 8. Max pone el resto en cajas de 10. ¿Cuántas cajas llena?',
        steps: ['Rosquillas que hace', 'Rosquillas que come Max', 'Rosquillas que comen los dos', 'Rosquillas que quedan', '10 rosquillas llenan una caja'],
        unit: 'cajas',
    },
    hi: {
        text: 'मैक्स 12 दिन तक रोज़ 10 डोनट बनाता है। वह रोज़ 1 डोनट खाता है। अंत में लियो 8 डोनट खाता है। मैक्स बाकी डोनट 10-10 के डिब्बों में रखता है। वह कितने डिब्बे भरता है?',
        steps: ['बने हुए डोनट', 'मैक्स के खाए डोनट', 'दोनों के खाए डोनट', 'बचे हुए डोनट', '10 डोनट का एक डिब्बा'],
        unit: 'डिब्बे',
    },
    ro: {
        text: 'Max face câte 10 gogoși pe zi, timp de 12 zile. În fiecare zi mănâncă 1 gogoașă. La sfârșit, Leo mănâncă 8 gogoși. Max pune restul în cutii de câte 10. Câte cutii umple?',
        steps: ['Gogoșile făcute', 'Gogoșile mâncate de Max', 'Gogoșile mâncate de amândoi', 'Gogoșile rămase', '10 gogoși umplu o cutie'],
        unit: 'cutii',
    },
    de: {
        text: 'Max backt 12 Tage lang 10 Donuts am Tag. Jeden Tag isst er 1 Donut. Am Ende isst Leo 8 Donuts. Den Rest legt Max in Schachteln zu je 10. Wie viele Schachteln füllt er?',
        steps: ['Gebackene Donuts', 'Donuts, die Max isst', 'Donuts, die beide essen', 'Donuts, die übrig sind', '10 Donuts füllen eine Schachtel'],
        unit: 'Schachteln',
    },
};
