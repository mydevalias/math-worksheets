// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 5408.
export default {
    sums: ['2 x 2 = 4', '4 - 1 = 3', '2 + 4 + 3 = 9', '9 x 60 = 540'],
    en: {
        text: 'Eva studies for a test. On the first day she studies 2 hours. On the second day she studies twice as long. On the third day she studies 1 hour less than on the second day. How many minutes does she study in total?',
        steps: ['Hours on the second day', 'Hours on the third day', 'All the hours', 'The hours in minutes'],
        unit: 'minutes',
    },
    zh: {
        text: '伊娃为考试复习。第一天她学了2个小时，第二天学的时间是第一天的两倍，第三天比第二天少学1个小时。她一共学了多少分钟？',
        steps: ['第二天的小时数', '第三天的小时数', '一共的小时数', '把小时换成分钟'],
        unit: '分钟',
    },
    es: {
        text: 'Eva estudia para un examen. El primer día estudia 2 horas. El segundo día estudia el doble. El tercer día estudia 1 hora menos que el segundo. ¿Cuántos minutos estudia en total?',
        steps: ['Horas del segundo día', 'Horas del tercer día', 'Todas las horas', 'Las horas en minutos'],
        unit: 'minutos',
    },
    hi: {
        text: 'ईवा परीक्षा के लिए पढ़ती है। पहले दिन वह 2 घंटे पढ़ती है। दूसरे दिन वह उससे दुगुना पढ़ती है। तीसरे दिन वह दूसरे दिन से 1 घंटा कम पढ़ती है। वह कुल कितने मिनट पढ़ती है?',
        steps: ['दूसरे दिन के घंटे', 'तीसरे दिन के घंटे', 'सारे घंटे', 'घंटों को मिनट में बदलो'],
        unit: 'मिनट',
    },
    ro: {
        text: 'Eva învață pentru un test. În prima zi învață 2 ore. În a doua zi învață de două ori mai mult. În a treia zi învață cu 1 oră mai puțin decât în a doua. Câte minute învață în total?',
        steps: ['Orele din a doua zi', 'Orele din a treia zi', 'Toate orele', 'Orele în minute'],
        unit: 'minute',
    },
    de: {
        text: 'Eva lernt für einen Test. Am ersten Tag lernt sie 2 Stunden. Am zweiten Tag lernt sie doppelt so lange. Am dritten Tag lernt sie 1 Stunde weniger als am zweiten Tag. Wie viele Minuten lernt sie insgesamt?',
        steps: ['Stunden am zweiten Tag', 'Stunden am dritten Tag', 'Alle Stunden', 'Die Stunden in Minuten'],
        unit: 'Minuten',
    },
};
