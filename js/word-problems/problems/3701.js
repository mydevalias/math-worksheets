// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3701.
export default {
    sums: ['12 - 2 = 10', '10 + 5 = 15', '12 + 10 + 15 = 37', '37 x 10 = 370'],
    en: {
        text: 'Machine A closes 12 bottles a minute. Machine B closes 2 fewer than machine A. Machine C closes 5 more than machine B. How many bottles do the three machines close in 10 minutes?',
        steps: ['Machine B in a minute', 'Machine C in a minute', 'All three in a minute', 'All three in 10 minutes'],
        unit: 'bottles',
    },
    zh: {
        text: '机器A每分钟给12个瓶子盖盖子，机器B比A少2个，机器C比B多5个。三台机器10分钟一共盖好多少个瓶子？',
        steps: ['机器B每分钟', '机器C每分钟', '三台机器每分钟', '三台机器10分钟'],
        unit: '个瓶子',
    },
    es: {
        text: 'La máquina A cierra 12 botellas por minuto. La B cierra 2 menos que la A. La C cierra 5 más que la B. ¿Cuántas botellas cierran las tres en 10 minutos?',
        steps: ['La máquina B en un minuto', 'La máquina C en un minuto', 'Las tres en un minuto', 'Las tres en 10 minutos'],
        unit: 'botellas',
    },
    hi: {
        text: 'मशीन A एक मिनट में 12 बोतलें बंद करती है। मशीन B मशीन A से 2 कम बंद करती है। मशीन C मशीन B से 5 ज़्यादा बंद करती है। तीनों मशीनें 10 मिनट में कितनी बोतलें बंद करती हैं?',
        steps: ['मशीन B एक मिनट में', 'मशीन C एक मिनट में', 'तीनों एक मिनट में', 'तीनों 10 मिनट में'],
        unit: 'बोतलें',
    },
    ro: {
        text: 'Mașina A închide 12 sticle pe minut. Mașina B închide cu 2 mai puține decât A. Mașina C închide cu 5 mai multe decât B. Câte sticle închid cele trei mașini în 10 minute?',
        steps: ['Mașina B într-un minut', 'Mașina C într-un minut', 'Toate trei într-un minut', 'Toate trei în 10 minute'],
        unit: 'sticle',
    },
    de: {
        text: 'Maschine A verschließt 12 Flaschen pro Minute. Maschine B verschließt 2 weniger als Maschine A. Maschine C verschließt 5 mehr als Maschine B. Wie viele Flaschen verschließen die drei Maschinen in 10 Minuten?',
        steps: ['Maschine B in einer Minute', 'Maschine C in einer Minute', 'Alle drei in einer Minute', 'Alle drei in 10 Minuten'],
        unit: 'Flaschen',
    },
};
