// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1994.
export default {
    sums: ['5 x 2 = 10', '5 + 10 = 15', '15 x 20 = 300'],
    en: {
        text: 'A green frog jumps 5 times a minute. A brown frog jumps twice as often. How many jumps do the two frogs make in 20 minutes?',
        steps: ['The brown frog in one minute', 'Both frogs in one minute', 'Both frogs in 20 minutes'],
        unit: 'jumps',
    },
    zh: {
        text: '一只绿青蛙每分钟跳5次，一只棕青蛙每分钟跳的次数是它的两倍。两只青蛙20分钟一共跳多少次？',
        steps: ['棕青蛙一分钟跳的次数', '两只青蛙一分钟跳的次数', '两只青蛙20分钟跳的次数'],
        unit: '次',
    },
    es: {
        text: 'Una rana verde salta 5 veces por minuto. Una rana marrón salta el doble. ¿Cuántos saltos dan las dos ranas en 20 minutos?',
        steps: ['La rana marrón en un minuto', 'Las dos ranas en un minuto', 'Las dos ranas en 20 minutos'],
        unit: 'saltos',
    },
    hi: {
        text: 'एक हरा मेंढक एक मिनट में 5 बार कूदता है। एक भूरा मेंढक उससे दुगुनी बार कूदता है। दोनों मेंढक 20 मिनट में कुल कितनी छलाँगें लगाते हैं?',
        steps: ['भूरा मेंढक एक मिनट में', 'दोनों मेंढक एक मिनट में', 'दोनों मेंढक 20 मिनट में'],
        unit: 'छलाँगें',
    },
    ro: {
        text: 'O broască verde sare de 5 ori pe minut. O broască maro sare de două ori mai des. Câte sărituri fac cele două broaște în 20 de minute?',
        steps: ['Broasca maro într-un minut', 'Ambele broaște într-un minut', 'Ambele broaște în 20 de minute'],
        unit: 'sărituri',
    },
    de: {
        text: 'Ein grüner Frosch springt 5-mal pro Minute. Ein brauner Frosch springt doppelt so oft. Wie viele Sprünge machen die beiden Frösche in 20 Minuten?',
        steps: ['Der braune Frosch in einer Minute', 'Beide Frösche in einer Minute', 'Beide Frösche in 20 Minuten'],
        unit: 'Sprünge',
    },
};
