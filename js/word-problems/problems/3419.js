// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3419.
export default {
    sums: ['5 x 30 = 150', '10 x 150 = 1500', '50 - 10 = 40', '40 x 50 = 2000', '1500 + 2000 = 3500'],
    en: {
        text: 'An album has 50 pages. Each of the first 10 pages has 5 rows of 30 stamps. Each of the other pages has 50 stamps. How many stamps are in the album?',
        steps: ['Stamps on one of the first pages', 'Stamps on the first 10 pages', 'The other pages', 'Stamps on the other pages', 'All the stamps'],
        unit: 'stamps',
    },
    zh: {
        text: '一本集邮册有50页。前10页每页有5行邮票，每行30张。其余的每页有50张邮票。集邮册里一共有多少张邮票？',
        steps: ['前10页中每一页的邮票', '前10页一共的邮票', '其余的页数', '其余各页的邮票', '所有的邮票'],
        unit: '张邮票',
    },
    es: {
        text: 'Un álbum tiene 50 páginas. Cada una de las 10 primeras páginas tiene 5 filas de 30 sellos. Cada una de las demás páginas tiene 50 sellos. ¿Cuántos sellos hay en el álbum?',
        steps: ['Sellos en una de las primeras páginas', 'Sellos en las 10 primeras', 'Las otras páginas', 'Sellos en las otras páginas', 'Todos los sellos'],
        unit: 'sellos',
    },
    hi: {
        text: 'एक किताब में 50 पन्ने हैं। पहले 10 पन्नों में से हर एक पर 30-30 डाक टिकटों की 5 कतारें हैं। बाकी हर पन्ने पर 50 डाक टिकट हैं। किताब में कुल कितने डाक टिकट हैं?',
        steps: ['शुरू के एक पन्ने के टिकट', 'पहले 10 पन्नों के टिकट', 'बाकी पन्ने', 'बाकी पन्नों के टिकट', 'सारे टिकट'],
        unit: 'डाक टिकट',
    },
    ro: {
        text: 'Un album are 50 de pagini. Fiecare dintre primele 10 pagini are 5 rânduri cu câte 30 de timbre. Fiecare dintre celelalte pagini are 50 de timbre. Câte timbre sunt în album?',
        steps: ['Timbrele de pe una din primele pagini', 'Timbrele de pe primele 10 pagini', 'Celelalte pagini', 'Timbrele de pe celelalte pagini', 'Toate timbrele'],
        unit: 'timbre',
    },
    de: {
        text: 'Ein Album hat 50 Seiten. Jede der ersten 10 Seiten hat 5 Reihen mit je 30 Briefmarken. Jede der anderen Seiten hat 50 Briefmarken. Wie viele Briefmarken sind im Album?',
        steps: ['Briefmarken auf einer der ersten Seiten', 'Briefmarken auf den ersten 10 Seiten', 'Die anderen Seiten', 'Briefmarken auf den anderen Seiten', 'Alle Briefmarken'],
        unit: 'Briefmarken',
    },
};
