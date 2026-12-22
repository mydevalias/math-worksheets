// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2410.
export default {
    sums: ['30 - 8 = 22', '22 x 10 = 220', '10 - 2 = 8', '22 x 8 = 176', '220 + 176 = 396'],
    en: {
        text: 'Nina listens to 10 songs a day and Mia listens to 2 fewer. June has 30 days, and 8 of them are weekend days. At the weekend they do not listen to songs. How many songs do they both listen to in June?',
        steps: ['Days with songs', 'Songs for Nina', 'Mia\'s songs in a day', 'Songs for Mia', 'Both together'],
        unit: 'songs',
    },
    zh: {
        text: '妮娜每天听10首歌，米娅每天比她少听2首。六月有30天，其中8天是周末，周末她们不听歌。六月她们两人一共听多少首歌？',
        steps: ['听歌的天数', '妮娜听的歌', '米娅每天听的歌', '米娅听的歌', '两人一共'],
        unit: '首歌',
    },
    es: {
        text: 'Nina escucha 10 canciones al día y Mia escucha 2 menos. Junio tiene 30 días, y 8 son de fin de semana. El fin de semana no escuchan canciones. ¿Cuántas canciones escuchan las dos en junio?',
        steps: ['Días con canciones', 'Canciones de Nina', 'Canciones de Mia al día', 'Canciones de Mia', 'Las dos juntas'],
        unit: 'canciones',
    },
    hi: {
        text: 'नीना रोज़ 10 गाने सुनती है और मिया उससे 2 कम। जून में 30 दिन हैं, जिनमें से 8 दिन शनिवार या रविवार हैं। इन दिनों वे गाने नहीं सुनतीं। जून में दोनों मिलाकर कितने गाने सुनती हैं?',
        steps: ['गाने सुनने के दिन', 'नीना के गाने', 'मिया के रोज़ के गाने', 'मिया के गाने', 'दोनों मिलाकर'],
        unit: 'गाने',
    },
    ro: {
        text: 'Nina ascultă 10 cântece pe zi, iar Mia ascultă cu 2 mai puține. Iunie are 30 de zile, iar 8 dintre ele sunt în weekend. În weekend ele nu ascultă cântece. Câte cântece ascultă amândouă în iunie?',
        steps: ['Zilele cu cântece', 'Cântecele Ninei', 'Cântecele Miei pe zi', 'Cântecele Miei', 'Amândouă împreună'],
        unit: 'cântece',
    },
    de: {
        text: 'Nina hört jeden Tag 10 Lieder, und Mia hört 2 weniger. Der Juni hat 30 Tage, davon sind 8 am Wochenende. Am Wochenende hören sie keine Lieder. Wie viele Lieder hören beide zusammen im Juni?',
        steps: ['Tage mit Liedern', 'Ninas Lieder', 'Mias Lieder an einem Tag', 'Mias Lieder', 'Beide zusammen'],
        unit: 'Lieder',
    },
};
