// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6999.
export default {
    sums: ['90 - 60 = 30', '210 - 90 = 120', '120 : 30 = 4'],
    en: {
        text: 'Eva\'s book has 210 pages. One hour ago she was on page 60. Now she is on page 90. She always reads just as fast. How many more hours does she need to finish the book?',
        steps: ['Pages in one hour', 'Pages that are left', 'Hours she still needs'],
        unit: 'hours',
    },
    zh: {
        text: '伊娃的书有210页。一个小时前她读到第60页，现在读到第90页。她的速度一直一样。她还需要多少个小时才能读完？',
        steps: ['一个小时读的页数', '剩下的页数', '还需要的小时数'],
        unit: '小时',
    },
    es: {
        text: 'El libro de Eva tiene 210 páginas. Hace una hora estaba en la página 60. Ahora está en la 90. Siempre lee igual de rápido. ¿Cuántas horas más necesita para terminarlo?',
        steps: ['Páginas en una hora', 'Páginas que faltan', 'Horas que necesita'],
        unit: 'horas',
    },
    hi: {
        text: 'ईवा की किताब में 210 पन्ने हैं। एक घंटे पहले वह पन्ना 60 पर थी। अब वह पन्ना 90 पर है। वह हमेशा एक ही रफ़्तार से पढ़ती है। किताब पूरी करने में उसे और कितने घंटे लगेंगे?',
        steps: ['एक घंटे के पन्ने', 'बाकी पन्ने', 'और इतने घंटे चाहिए'],
        unit: 'घंटे',
    },
    ro: {
        text: 'Cartea Evei are 210 pagini. Acum o oră era la pagina 60. Acum este la pagina 90. Citește mereu la fel de repede. De câte ore mai are nevoie ca să termine cartea?',
        steps: ['Paginile dintr-o oră', 'Paginile rămase', 'Orele de care mai are nevoie'],
        unit: 'ore',
    },
    de: {
        text: 'Evas Buch hat 210 Seiten. Vor einer Stunde war sie auf Seite 60. Jetzt ist sie auf Seite 90. Sie liest immer gleich schnell. Wie viele Stunden braucht sie noch bis zum Ende?',
        steps: ['Seiten in einer Stunde', 'Seiten, die übrig sind', 'Stunden, die sie noch braucht'],
        unit: 'Stunden',
    },
};
