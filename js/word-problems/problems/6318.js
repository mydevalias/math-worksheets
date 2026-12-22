// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6318.
export default {
    sums: ['30 x 6 = 180', '30 x 5 = 150', '30 x 8 = 240', '180 + 150 + 240 = 570', '570 : 3 = 190'],
    en: {
        text: 'April, June and September have 30 days each. Sam works 6 hours every day in April, 5 hours every day in June and 8 hours every day in September. How many hours a month does he work on average in these 3 months?',
        steps: ['Hours in April', 'Hours in June', 'Hours in September', 'All the hours', 'Shared among 3 months'],
        unit: 'hours',
    },
    zh: {
        text: '四月、六月和九月都有30天。萨姆四月每天工作6个小时，六月每天5个小时，九月每天8个小时。这3个月他平均每月工作多少个小时？',
        steps: ['四月的小时数', '六月的小时数', '九月的小时数', '一共的小时数', '平均分到3个月'],
        unit: '小时',
    },
    es: {
        text: 'Abril, junio y septiembre tienen 30 días cada uno. Sam trabaja 6 horas al día en abril, 5 horas al día en junio y 8 horas al día en septiembre. ¿Cuántas horas al mes trabaja de media en estos 3 meses?',
        steps: ['Horas de abril', 'Horas de junio', 'Horas de septiembre', 'Todas las horas', 'Repartidas entre 3 meses'],
        unit: 'horas',
    },
    hi: {
        text: 'अप्रैल, जून और सितंबर में 30-30 दिन होते हैं। सैम अप्रैल में रोज़ 6 घंटे, जून में रोज़ 5 घंटे और सितंबर में रोज़ 8 घंटे काम करता है। इन 3 महीनों में वह एक महीने में औसत कितने घंटे काम करता है?',
        steps: ['अप्रैल के घंटे', 'जून के घंटे', 'सितंबर के घंटे', 'सारे घंटे', '3 महीनों में बाँटो'],
        unit: 'घंटे',
    },
    ro: {
        text: 'Aprilie, iunie și septembrie au câte 30 de zile. Sam lucrează 6 ore pe zi în aprilie, 5 ore pe zi în iunie și 8 ore pe zi în septembrie. Câte ore pe lună lucrează în medie în aceste 3 luni?',
        steps: ['Orele din aprilie', 'Orele din iunie', 'Orele din septembrie', 'Toate orele', 'Împărțite la 3 luni'],
        unit: 'ore',
    },
    de: {
        text: 'April, Juni und September haben je 30 Tage. Sam arbeitet im April jeden Tag 6 Stunden, im Juni jeden Tag 5 Stunden und im September jeden Tag 8 Stunden. Wie viele Stunden im Monat arbeitet er in diesen 3 Monaten im Durchschnitt?',
        steps: ['Stunden im April', 'Stunden im Juni', 'Stunden im September', 'Alle Stunden', 'Auf 3 Monate verteilt'],
        unit: 'Stunden',
    },
};
