// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5639.
export default {
    sums: ['7 x 5 = 35', '8 x 2 = 16', '35 + 16 = 51'],
    en: {
        text: 'Emma sleeps 7 hours a day on the 5 school days and 8 hours a day on the 2 weekend days. How many hours does she sleep in a week?',
        steps: ['Hours on school days', 'Hours at the weekend', 'The whole week'],
        unit: 'hours',
    },
    zh: {
        text: '艾玛在5个上学日每天睡7个小时，在周末2天每天睡8个小时。她一个星期睡多少个小时？',
        steps: ['上学日的小时数', '周末的小时数', '整个星期'],
        unit: '小时',
    },
    es: {
        text: 'Emma duerme 7 horas al día los 5 días de colegio y 8 horas al día los 2 días del fin de semana. ¿Cuántas horas duerme en una semana?',
        steps: ['Horas en días de colegio', 'Horas en el fin de semana', 'Toda la semana'],
        unit: 'horas',
    },
    hi: {
        text: 'एमा स्कूल के 5 दिनों में रोज़ 7 घंटे और छुट्टी के 2 दिनों में रोज़ 8 घंटे सोती है। वह एक हफ़्ते में कितने घंटे सोती है?',
        steps: ['स्कूल के दिनों के घंटे', 'छुट्टी के दिनों के घंटे', 'पूरा हफ़्ता'],
        unit: 'घंटे',
    },
    ro: {
        text: 'Emma doarme câte 7 ore în cele 5 zile de școală și câte 8 ore în cele 2 zile de weekend. Câte ore doarme într-o săptămână?',
        steps: ['Orele din zilele de școală', 'Orele din weekend', 'Toată săptămâna'],
        unit: 'ore',
    },
    de: {
        text: 'Emma schläft an den 5 Schultagen je 7 Stunden und an den 2 Tagen am Wochenende je 8 Stunden. Wie viele Stunden schläft sie in einer Woche?',
        steps: ['Stunden an Schultagen', 'Stunden am Wochenende', 'Die ganze Woche'],
        unit: 'Stunden',
    },
};
