// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5746.
export default {
    sums: ['10 + 5 = 15', '2 x 60 = 120', '120 : 15 = 8'],
    en: {
        text: 'Max skates for 10 minutes and then rests for 5 minutes. He does this again and again for 2 hours. How many times does he skate?',
        steps: ['One time with the rest', 'The 2 hours in minutes', 'How many times he skates'],
        unit: 'times',
    },
    zh: {
        text: '马克斯滑冰10分钟，然后休息5分钟，这样一直重复了2个小时。他一共滑了多少次？',
        steps: ['滑一次加休息', '把2个小时换成分钟', '滑了几次'],
        unit: '次',
    },
    es: {
        text: 'Max patina 10 minutos y luego descansa 5 minutos. Lo repite todo el tiempo durante 2 horas. ¿Cuántas veces patina?',
        steps: ['Una vez con el descanso', 'Las 2 horas en minutos', 'Cuántas veces patina'],
        unit: 'veces',
    },
    hi: {
        text: 'मैक्स 10 मिनट स्केटिंग करता है और फिर 5 मिनट आराम करता है। वह 2 घंटे तक बार-बार ऐसा करता है। वह कितनी बार स्केटिंग करता है?',
        steps: ['एक बार, आराम के साथ', '2 घंटे मिनटों में', 'कितनी बार स्केटिंग'],
        unit: 'बार',
    },
    ro: {
        text: 'Max patinează 10 minute, apoi se odihnește 5 minute. Repetă asta timp de 2 ore. De câte ori patinează?',
        steps: ['O dată, cu odihnă', 'Cele 2 ore în minute', 'De câte ori patinează'],
        unit: 'ori',
    },
    de: {
        text: 'Max fährt 10 Minuten Schlittschuh und ruht sich dann 5 Minuten aus. Das wiederholt er 2 Stunden lang. Wie oft fährt er Schlittschuh?',
        steps: ['Ein Mal mit Pause', 'Die 2 Stunden in Minuten', 'Wie oft er fährt'],
        unit: 'Mal',
    },
};
