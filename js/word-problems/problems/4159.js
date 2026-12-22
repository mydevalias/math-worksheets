// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4159.
export default {
    sums: ['20 x 7 = 140', '20 : 4 = 5', '5 x 2 = 10', '140 - 10 = 130'],
    en: {
        text: 'A hall has 20 lamps with 7 bulbs in each. In 1/4 of the lamps, 2 bulbs are broken. How many bulbs in the hall still work?',
        steps: ['All the bulbs', 'Lamps with broken bulbs', 'Broken bulbs', 'Bulbs that still work'],
        unit: 'bulbs',
    },
    zh: {
        text: '大厅里有20盏灯，每盏有7个灯泡。其中1/4的灯，每盏坏了2个灯泡。大厅里还有多少个灯泡是好的？',
        steps: ['所有的灯泡', '有坏灯泡的灯', '坏了的灯泡', '好的灯泡'],
        unit: '个灯泡',
    },
    es: {
        text: 'Una sala tiene 20 lámparas con 7 bombillas cada una. En 1/4 de las lámparas hay 2 bombillas rotas en cada una. ¿Cuántas bombillas de la sala funcionan todavía?',
        steps: ['Todas las bombillas', 'Lámparas con bombillas rotas', 'Bombillas rotas', 'Bombillas que funcionan'],
        unit: 'bombillas',
    },
    hi: {
        text: 'एक बड़े कमरे में 20 लैंप हैं और हर लैंप में 7 बल्ब। 1/4 लैंपों में से हर एक में 2 बल्ब खराब हैं। कमरे के कितने बल्ब अब भी ठीक हैं?',
        steps: ['सारे बल्ब', 'खराब बल्ब वाले लैंप', 'खराब बल्ब', 'ठीक बल्ब'],
        unit: 'बल्ब',
    },
    ro: {
        text: 'O sală are 20 de lămpi cu câte 7 becuri. La 1/4 din lămpi sunt arse câte 2 becuri. Câte becuri din sală mai funcționează?',
        steps: ['Toate becurile', 'Lămpile cu becuri arse', 'Becurile arse', 'Becurile care funcționează'],
        unit: 'becuri',
    },
    de: {
        text: 'In einem Saal hängen 20 Lampen mit je 7 Glühbirnen. Bei 1/4 der Lampen sind je 2 Birnen kaputt. Wie viele Birnen im Saal leuchten noch?',
        steps: ['Alle Glühbirnen', 'Lampen mit kaputten Birnen', 'Kaputte Birnen', 'Birnen, die noch leuchten'],
        unit: 'Glühbirnen',
    },
};
