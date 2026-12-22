// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2733.
export default {
    sums: ['4 x 5 = 20', '5 x 5 = 25', '2 x 2 = 4', '25 + 4 = 29', '29 x 20 = 580', '3 x 580 = 1740'],
    en: {
        text: 'A baker has 4 ovens. Each oven bakes 5 loaves an hour. The ovens work 5 hours a day on 5 days, and 2 hours a day on the other 2 days of the week. How many loaves does the baker bake in 3 weeks?',
        steps: ['Loaves in one hour', 'Hours on the first 5 days', 'Hours on the other 2 days', 'Hours in one week', 'Loaves in one week', 'Loaves in 3 weeks'],
        unit: 'loaves',
    },
    zh: {
        text: '面包师有4个烤箱，每个烤箱每小时烤5个面包。一周有5天每天烤5个小时，另外2天每天烤2个小时。3周一共烤多少个面包？',
        steps: ['一小时的面包', '前5天的小时数', '另外2天的小时数', '一周的小时数', '一周的面包', '3周的面包'],
        unit: '个面包',
    },
    es: {
        text: 'Un panadero tiene 4 hornos. Cada horno hace 5 panes por hora. Los hornos funcionan 5 horas al día durante 5 días, y 2 horas al día los otros 2 días de la semana. ¿Cuántos panes hace en 3 semanas?',
        steps: ['Panes en una hora', 'Horas de los 5 primeros días', 'Horas de los otros 2 días', 'Horas en una semana', 'Panes en una semana', 'Panes en 3 semanas'],
        unit: 'panes',
    },
    hi: {
        text: 'एक बेकरी में 4 ओवन हैं। हर ओवन एक घंटे में 5 ब्रेड बनाता है। ओवन 5 दिन रोज़ 5 घंटे और हफ़्ते के बाकी 2 दिन रोज़ 2 घंटे चलते हैं। 3 हफ़्तों में कितनी ब्रेड बनती हैं?',
        steps: ['एक घंटे की ब्रेड', 'पहले 5 दिनों के घंटे', 'बाकी 2 दिनों के घंटे', 'एक हफ़्ते के घंटे', 'एक हफ़्ते की ब्रेड', '3 हफ़्तों की ब्रेड'],
        unit: 'ब्रेड',
    },
    ro: {
        text: 'Un brutar are 4 cuptoare. Fiecare cuptor coace 5 pâini pe oră. Cuptoarele merg câte 5 ore pe zi în 5 zile și câte 2 ore pe zi în celelalte 2 zile ale săptămânii. Câte pâini coace în 3 săptămâni?',
        steps: ['Pâinile dintr-o oră', 'Orele din primele 5 zile', 'Orele din celelalte 2 zile', 'Orele dintr-o săptămână', 'Pâinile dintr-o săptămână', 'Pâinile din 3 săptămâni'],
        unit: 'pâini',
    },
    de: {
        text: 'Ein Bäcker hat 4 Öfen. Jeder Ofen backt 5 Brote pro Stunde. Die Öfen laufen an 5 Tagen je 5 Stunden und an den anderen 2 Tagen der Woche je 2 Stunden. Wie viele Brote backt der Bäcker in 3 Wochen?',
        steps: ['Brote in einer Stunde', 'Stunden an den ersten 5 Tagen', 'Stunden an den anderen 2 Tagen', 'Stunden in einer Woche', 'Brote in einer Woche', 'Brote in 3 Wochen'],
        unit: 'Brote',
    },
};
