// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4872.
export default {
    sums: ['80 : 4 = 20', '80 - 20 = 60', '60 : 4 x 3 = 45', '60 - 45 = 15', '20 + 15 = 35'],
    en: {
        text: 'A farm has 80 birds: 1/4 of them are roosters and the rest are hens. Only 3/4 of the hens lay eggs. How many birds, roosters and hens, do not lay eggs?',
        steps: ['Roosters', 'Hens', 'Hens that lay eggs', 'Hens that do not lay eggs', 'All that do not lay eggs'],
        unit: 'birds',
    },
    zh: {
        text: '农场有80只鸡，1/4是公鸡，其余是母鸡。只有3/4的母鸡下蛋。公鸡和母鸡一共有多少只不下蛋？',
        steps: ['公鸡', '母鸡', '下蛋的母鸡', '不下蛋的母鸡', '所有不下蛋的'],
        unit: '只',
    },
    es: {
        text: 'Una granja tiene 80 aves: 1/4 son gallos y el resto son gallinas. Solo 3/4 de las gallinas ponen huevos. ¿Cuántas aves, entre gallos y gallinas, no ponen huevos?',
        steps: ['Gallos', 'Gallinas', 'Gallinas que ponen huevos', 'Gallinas que no ponen', 'Todas las que no ponen'],
        unit: 'aves',
    },
    hi: {
        text: 'एक खेत में 80 पक्षी हैं: 1/4 मुर्गे हैं और बाकी मुर्गियाँ। केवल 3/4 मुर्गियाँ अंडे देती हैं। मुर्गे और मुर्गियाँ मिलाकर कितने पक्षी अंडे नहीं देते?',
        steps: ['मुर्गे', 'मुर्गियाँ', 'अंडे देने वाली मुर्गियाँ', 'अंडे न देने वाली मुर्गियाँ', 'अंडे न देने वाले सारे'],
        unit: 'पक्षी',
    },
    ro: {
        text: 'O fermă are 80 de păsări: 1/4 sunt cocoși, iar restul sunt găini. Doar 3/4 din găini fac ouă. Câte păsări, cocoși și găini, nu fac ouă?',
        steps: ['Cocoșii', 'Găinile', 'Găinile care fac ouă', 'Găinile care nu fac ouă', 'Toate păsările care nu fac ouă'],
        unit: 'păsări',
    },
    de: {
        text: 'Ein Bauernhof hat 80 Vögel: 1/4 davon sind Hähne und der Rest sind Hennen. Nur 3/4 der Hennen legen Eier. Wie viele Vögel, Hähne und Hennen, legen keine Eier?',
        steps: ['Hähne', 'Hennen', 'Hennen, die Eier legen', 'Hennen, die keine Eier legen', 'Alle, die keine Eier legen'],
        unit: 'Vögel',
    },
};
