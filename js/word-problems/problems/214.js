// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 214.
export default {
    sums: ['2 x 50 = 100', '50 + 100 = 150', '60 - 20 = 40', '60 + 40 = 100', '150 + 100 = 250'],
    en: {
        text: 'In the morning Max plants 50 seeds and Tom plants twice as many. In the afternoon Max plants 60 seeds and Tom plants 20 fewer than Max. How many seeds do they plant in total?',
        steps: ['Tom in the morning', 'Both in the morning', 'Tom in the afternoon', 'Both in the afternoon', 'All the seeds'],
        unit: 'seeds',
    },
    zh: {
        text: '早上马克斯种了50颗种子，汤姆种的是他的两倍。下午马克斯种了60颗，汤姆比他少种20颗。他们一共种了多少颗种子？',
        steps: ['汤姆早上种的', '两人早上一共', '汤姆下午种的', '两人下午一共', '所有的种子'],
        unit: '颗种子',
    },
    es: {
        text: 'Por la mañana Max planta 50 semillas y Tom planta el doble. Por la tarde Max planta 60 semillas y Tom planta 20 menos que Max. ¿Cuántas semillas plantan en total?',
        steps: ['Tom por la mañana', 'Los dos por la mañana', 'Tom por la tarde', 'Los dos por la tarde', 'Todas las semillas'],
        unit: 'semillas',
    },
    hi: {
        text: 'सुबह मैक्स 50 बीज बोता है और टॉम उससे दुगुने बोता है। दोपहर में मैक्स 60 बीज बोता है और टॉम उससे 20 कम बोता है। वे कुल कितने बीज बोते हैं?',
        steps: ['टॉम सुबह', 'दोनों सुबह', 'टॉम दोपहर में', 'दोनों दोपहर में', 'सारे बीज'],
        unit: 'बीज',
    },
    ro: {
        text: 'Dimineața Max plantează 50 de semințe, iar Tom plantează de două ori mai multe. După-amiaza Max plantează 60 de semințe, iar Tom cu 20 mai puține decât Max. Câte semințe plantează în total?',
        steps: ['Tom dimineața', 'Amândoi dimineața', 'Tom după-amiaza', 'Amândoi după-amiaza', 'Toate semințele'],
        unit: 'semințe',
    },
    de: {
        text: 'Am Morgen sät Max 50 Samen und Tom sät doppelt so viele. Am Nachmittag sät Max 60 Samen und Tom sät 20 weniger als Max. Wie viele Samen säen sie insgesamt?',
        steps: ['Tom am Morgen', 'Beide am Morgen', 'Tom am Nachmittag', 'Beide am Nachmittag', 'Alle Samen'],
        unit: 'Samen',
    },
};
