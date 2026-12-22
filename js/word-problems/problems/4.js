// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4.
export default {
    sums: ['12 x 2 = 24', '12 + 24 = 36', '120 - 36 = 84', '84 : 2 = 42'],
    en: {
        text: 'Mia reads a book with 120 pages. Yesterday she read 12 pages. Today she read twice as many. Tomorrow she wants to read half of the pages that are left. How many pages is that?',
        steps: ['Pages she read today', 'Pages she read on both days', 'Pages that are left', 'Half of these'],
        unit: 'pages',
    },
    zh: {
        text: '米娅在读一本120页的书。昨天她读了12页，今天读的是昨天的两倍。明天她想读剩下的一半。明天要读多少页？',
        steps: ['今天读的页数', '两天一共读的页数', '剩下的页数', '其中的一半'],
        unit: '页',
    },
    es: {
        text: 'Mia lee un libro de 120 páginas. Ayer leyó 12 páginas. Hoy leyó el doble. Mañana quiere leer la mitad de las páginas que quedan. ¿Cuántas páginas son?',
        steps: ['Páginas que leyó hoy', 'Páginas de los dos días', 'Páginas que quedan', 'La mitad de esas'],
        unit: 'páginas',
    },
    hi: {
        text: 'मिया 120 पन्नों की एक किताब पढ़ रही है। कल उसने 12 पन्ने पढ़े। आज उसने उससे दुगुने पढ़े। आने वाले कल वह बचे हुए पन्नों के आधे पढ़ना चाहती है। वे कितने पन्ने हैं?',
        steps: ['आज पढ़े हुए पन्ने', 'दोनों दिनों के पन्ने', 'बचे हुए पन्ने', 'इनके आधे'],
        unit: 'पन्ने',
    },
    ro: {
        text: 'Mia citește o carte de 120 de pagini. Ieri a citit 12 pagini. Azi a citit de două ori mai multe. Mâine vrea să citească jumătate din paginile rămase. Câte pagini înseamnă asta?',
        steps: ['Paginile citite azi', 'Paginile din cele două zile', 'Paginile rămase', 'Jumătate din ele'],
        unit: 'pagini',
    },
    de: {
        text: 'Mia liest ein Buch mit 120 Seiten. Gestern hat sie 12 Seiten gelesen. Heute hat sie doppelt so viele gelesen. Morgen möchte sie die Hälfte der übrigen Seiten lesen. Wie viele Seiten sind das?',
        steps: ['Seiten von heute', 'Seiten an beiden Tagen', 'Seiten, die übrig sind', 'Die Hälfte davon'],
        unit: 'Seiten',
    },
};
