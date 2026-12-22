// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6702.
export default {
    sums: ['5 x 6 = 30', '2 x 9 = 18', '2 x 1 = 2', '30 + 18 + 2 = 50', '4 x 50 = 200'],
    en: {
        text: 'Eva sleeps 6 hours on each of 5 nights and 9 hours on each of the other 2 nights of the week. She also naps for 1 hour on 2 days. How many hours does she sleep in 4 weeks?',
        steps: ['The first 5 nights', 'The other 2 nights', 'The naps', 'Hours in one week', 'Hours in 4 weeks'],
        unit: 'hours',
    },
    zh: {
        text: '伊娃一周有5个晚上每晚睡6个小时，另外2个晚上每晚睡9个小时。她还有2天每天午睡1个小时。4周里她一共睡多少个小时？',
        steps: ['前5个晚上', '另外2个晚上', '午睡', '一周的小时数', '4周的小时数'],
        unit: '小时',
    },
    es: {
        text: 'Eva duerme 6 horas cada una de 5 noches y 9 horas cada una de las otras 2 noches de la semana. También duerme una siesta de 1 hora 2 días. ¿Cuántas horas duerme en 4 semanas?',
        steps: ['Las 5 primeras noches', 'Las otras 2 noches', 'Las siestas', 'Horas en una semana', 'Horas en 4 semanas'],
        unit: 'horas',
    },
    hi: {
        text: 'ईवा हफ़्ते की 5 रातों में 6-6 घंटे और बाकी 2 रातों में 9-9 घंटे सोती है। वह 2 दिन दोपहर में 1-1 घंटा भी सोती है। 4 हफ़्तों में वह कुल कितने घंटे सोती है?',
        steps: ['पहली 5 रातें', 'बाकी 2 रातें', 'दोपहर की नींद', 'एक हफ़्ते के घंटे', '4 हफ़्तों के घंटे'],
        unit: 'घंटे',
    },
    ro: {
        text: 'Eva doarme câte 6 ore în 5 nopți și câte 9 ore în celelalte 2 nopți ale săptămânii. Mai doarme și la prânz câte 1 oră, în 2 zile. Câte ore doarme în 4 săptămâni?',
        steps: ['Primele 5 nopți', 'Celelalte 2 nopți', 'Somnul de prânz', 'Orele dintr-o săptămână', 'Orele din 4 săptămâni'],
        unit: 'ore',
    },
    de: {
        text: 'Eva schläft in 5 Nächten je 6 Stunden und in den anderen 2 Nächten der Woche je 9 Stunden. An 2 Tagen macht sie auch 1 Stunde Mittagsschlaf. Wie viele Stunden schläft sie in 4 Wochen?',
        steps: ['Die ersten 5 Nächte', 'Die anderen 2 Nächte', 'Der Mittagsschlaf', 'Stunden in einer Woche', 'Stunden in 4 Wochen'],
        unit: 'Stunden',
    },
};
