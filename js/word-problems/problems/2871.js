// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2871.
export default {
    sums: ['300 : 2 = 150', '150 : 3 = 50', '150 : 2 = 75', '50 + 75 = 125'],
    en: {
        text: 'Emma has 300 dollars and buys roses for 2 dollars each with all of it. She gives 1/3 of the roses to Ana and 1/2 of all the roses to Eva. How many roses does she give away?',
        steps: ['Roses she buys', 'Roses for Ana', 'Roses for Eva', 'Both together'],
        unit: 'roses',
    },
    zh: {
        text: '艾玛有300元，全部用来买玫瑰，每朵2元。她把玫瑰的1/3给安娜，把全部玫瑰的1/2给伊娃。她一共送出多少朵玫瑰？',
        steps: ['买的玫瑰', '给安娜的玫瑰', '给伊娃的玫瑰', '一共'],
        unit: '朵玫瑰',
    },
    es: {
        text: 'Emma tiene 300 euros y los gasta todos en rosas de 2 euros. Da 1/3 de las rosas a Ana y 1/2 de todas las rosas a Eva. ¿Cuántas rosas regala?',
        steps: ['Rosas que compra', 'Rosas para Ana', 'Rosas para Eva', 'Las dos juntas'],
        unit: 'rosas',
    },
    hi: {
        text: 'एमा के पास 300 रुपये हैं और वह उन सबसे 2-2 रुपये के गुलाब खरीदती है। वह गुलाबों का 1/3 आना को और सारे गुलाबों का 1/2 ईवा को देती है। वह कुल कितने गुलाब देती है?',
        steps: ['खरीदे हुए गुलाब', 'आना के गुलाब', 'ईवा के गुलाब', 'दोनों मिलाकर'],
        unit: 'गुलाब',
    },
    ro: {
        text: 'Emma are 300 de lei și îi cheltuiește pe toți pe trandafiri de câte 2 lei. Îi dă Anei 1/3 din trandafiri, iar Evei 1/2 din toți trandafirii. Câți trandafiri dă în total?',
        steps: ['Trandafirii cumpărați', 'Trandafirii pentru Ana', 'Trandafirii pentru Eva', 'Amândouă împreună'],
        unit: 'trandafiri',
    },
    de: {
        text: 'Emma hat 300 Euro und kauft für das ganze Geld Rosen für je 2 Euro. Sie gibt Ana 1/3 der Rosen und Eva 1/2 von allen Rosen. Wie viele Rosen verschenkt sie?',
        steps: ['Gekaufte Rosen', 'Rosen für Ana', 'Rosen für Eva', 'Beide zusammen'],
        unit: 'Rosen',
    },
};
