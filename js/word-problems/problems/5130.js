// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5130.
export default {
    sums: ['100 : 5 x 3 = 60', '100 : 5 = 20', '100 - 2 x 20 = 60', '60 : 5 = 12', '60 - 2 x 12 = 36', '60 + 36 = 96'],
    en: {
        text: 'Nina has 100 grapes. She has 3/5 as many strawberries as grapes. She gives each of her 2 friends 1/5 of all the grapes and 1/5 of all the strawberries. How many fruits does Nina have left?',
        steps: ['Strawberries', 'Grapes for one friend', 'Grapes that are left', 'Strawberries for one friend', 'Strawberries that are left', 'All the fruits that are left'],
        unit: 'fruits',
    },
    zh: {
        text: '妮娜有100颗葡萄，草莓的数量是葡萄的3/5。她给2个朋友每人1/5的葡萄和1/5的草莓。妮娜的葡萄和草莓一共还剩多少颗？',
        steps: ['草莓', '给一个朋友的葡萄', '剩下的葡萄', '给一个朋友的草莓', '剩下的草莓', '一共剩下的'],
        unit: '颗',
    },
    es: {
        text: 'Nina tiene 100 uvas. Sus fresas son 3/5 de las uvas. Da a cada una de sus 2 amigas 1/5 de todas las uvas y 1/5 de todas las fresas. ¿Cuántas frutas le quedan a Nina?',
        steps: ['Fresas', 'Uvas para una amiga', 'Uvas que quedan', 'Fresas para una amiga', 'Fresas que quedan', 'Todas las frutas que quedan'],
        unit: 'frutas',
    },
    hi: {
        text: 'नीना के पास 100 अंगूर हैं। उसकी स्ट्रॉबेरी अंगूरों का 3/5 हैं। वह अपनी 2 सहेलियों में से हर एक को सारे अंगूरों का 1/5 और सारी स्ट्रॉबेरी का 1/5 देती है। नीना के पास कितने फल बचे?',
        steps: ['स्ट्रॉबेरी', 'एक सहेली के अंगूर', 'बचे हुए अंगूर', 'एक सहेली की स्ट्रॉबेरी', 'बची हुई स्ट्रॉबेरी', 'सारे बचे हुए फल'],
        unit: 'फल',
    },
    ro: {
        text: 'Nina are 100 de boabe de strugure. Căpșunile ei sunt 3/5 din numărul boabelor. Dă fiecăreia dintre cele 2 prietene 1/5 din toate boabele și 1/5 din toate căpșunile. Câte fructe îi rămân Ninei?',
        steps: ['Căpșunile', 'Boabele pentru o prietenă', 'Boabele rămase', 'Căpșunile pentru o prietenă', 'Căpșunile rămase', 'Toate fructele rămase'],
        unit: 'fructe',
    },
    de: {
        text: 'Nina hat 100 Weintrauben. Sie hat 3/5 so viele Erdbeeren wie Weintrauben. Sie gibt jeder ihrer 2 Freundinnen 1/5 aller Weintrauben und 1/5 aller Erdbeeren. Wie viele Früchte hat Nina noch?',
        steps: ['Erdbeeren', 'Weintrauben für eine Freundin', 'Weintrauben, die übrig sind', 'Erdbeeren für eine Freundin', 'Erdbeeren, die übrig sind', 'Alle Früchte, die übrig sind'],
        unit: 'Früchte',
    },
};
