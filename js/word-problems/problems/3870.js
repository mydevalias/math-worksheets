// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3870.
export default {
    sums: ['7 x 8 = 56', '5 x 5 = 25', '2 x 6 = 12', '25 + 12 = 37', '56 - 37 = 19'],
    en: {
        text: 'Tom should sleep 8 hours a night, 7 nights a week. But he sleeps only 5 hours on each of the 5 school nights, and 6 hours on each of the other 2 nights. How many hours of sleep is he missing in a week?',
        steps: ['Hours he should sleep', 'Hours on school nights', 'Hours on the other nights', 'Hours he really sleeps', 'Hours that are missing'],
        unit: 'hours',
    },
    zh: {
        text: '汤姆应该每晚睡8个小时，一周7晚。可是上学的5晚他每晚只睡5个小时，另外2晚每晚睡6个小时。他一周少睡多少个小时？',
        steps: ['应该睡的小时数', '上学的晚上睡的小时数', '另外两晚睡的小时数', '实际睡的小时数', '少睡的小时数'],
        unit: '小时',
    },
    es: {
        text: 'Tom debería dormir 8 horas cada noche, 7 noches a la semana. Pero solo duerme 5 horas cada una de las 5 noches de colegio y 6 horas cada una de las otras 2 noches. ¿Cuántas horas de sueño le faltan en una semana?',
        steps: ['Horas que debería dormir', 'Horas en noches de colegio', 'Horas en las otras noches', 'Horas que duerme de verdad', 'Horas que faltan'],
        unit: 'horas',
    },
    hi: {
        text: 'टॉम को हफ़्ते की 7 रातों में हर रात 8 घंटे सोना चाहिए। पर स्कूल वाली 5 रातों में वह हर रात केवल 5 घंटे सोता है और बाकी 2 रातों में 6-6 घंटे। एक हफ़्ते में वह कितने घंटे कम सोता है?',
        steps: ['इतने घंटे सोना चाहिए', 'स्कूल वाली रातों के घंटे', 'बाकी रातों के घंटे', 'वह सच में इतने घंटे सोता है', 'इतने घंटे कम हैं'],
        unit: 'घंटे',
    },
    ro: {
        text: 'Tom ar trebui să doarmă 8 ore pe noapte, 7 nopți pe săptămână. Dar doarme doar câte 5 ore în cele 5 nopți de școală și câte 6 ore în celelalte 2 nopți. Câte ore de somn îi lipsesc într-o săptămână?',
        steps: ['Orele pe care ar trebui să le doarmă', 'Orele din nopțile de școală', 'Orele din celelalte nopți', 'Orele pe care le doarme', 'Orele care lipsesc'],
        unit: 'ore',
    },
    de: {
        text: 'Tom sollte 8 Stunden pro Nacht schlafen, 7 Nächte in der Woche. Aber er schläft in den 5 Schulnächten nur je 5 Stunden und in den anderen 2 Nächten je 6 Stunden. Wie viele Stunden Schlaf fehlen ihm in einer Woche?',
        steps: ['Stunden, die er schlafen sollte', 'Stunden in den Schulnächten', 'Stunden in den anderen Nächten', 'Stunden, die er wirklich schläft', 'Stunden, die fehlen'],
        unit: 'Stunden',
    },
};
