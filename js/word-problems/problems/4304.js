// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4304.
export default {
    sums: ['12 : 3 = 4', '12 x 5 = 60', '12 + 4 + 60 = 76'],
    en: {
        text: 'A farm has 12 hens. For every 3 hens there is one rooster. Each hen has 5 chicks. How many hens, roosters and chicks are there in total?',
        steps: ['Roosters', 'Chicks', 'All together'],
        unit: 'birds',
    },
    zh: {
        text: '农场里有12只母鸡，每3只母鸡就有一只公鸡，每只母鸡有5只小鸡。母鸡、公鸡和小鸡一共有多少只？',
        steps: ['公鸡', '小鸡', '一共'],
        unit: '只',
    },
    es: {
        text: 'Una granja tiene 12 gallinas. Por cada 3 gallinas hay un gallo. Cada gallina tiene 5 pollitos. ¿Cuántas gallinas, gallos y pollitos hay en total?',
        steps: ['Gallos', 'Pollitos', 'Todos juntos'],
        unit: 'aves',
    },
    hi: {
        text: 'एक खेत में 12 मुर्गियाँ हैं। हर 3 मुर्गियों पर एक मुर्गा है। हर मुर्गी के 5 चूज़े हैं। मुर्गियाँ, मुर्गे और चूज़े मिलाकर कितने हैं?',
        steps: ['मुर्गे', 'चूज़े', 'सब मिलाकर'],
        unit: 'पक्षी',
    },
    ro: {
        text: 'O fermă are 12 găini. La fiecare 3 găini este un cocoș. Fiecare găină are 5 pui. Câte găini, câți cocoși și câți pui sunt în total?',
        steps: ['Cocoșii', 'Puii', 'Toți împreună'],
        unit: 'păsări',
    },
    de: {
        text: 'Ein Bauernhof hat 12 Hennen. Auf je 3 Hennen kommt ein Hahn. Jede Henne hat 5 Küken. Wie viele Hennen, Hähne und Küken sind es insgesamt?',
        steps: ['Hähne', 'Küken', 'Alle zusammen'],
        unit: 'Vögel',
    },
};
