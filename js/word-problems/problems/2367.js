// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2367.
export default {
    sums: ['10 x 3 = 30', '10 x 4 = 40', '100 - 30 - 40 = 30', '30 - 10 - 10 = 10', '30 : 10 = 3'],
    en: {
        text: 'Mia puts 100 photos into an album with 30 pages. She puts 3 photos on each of the first 10 pages and 4 photos on each of the next 10 pages. She puts the same number on each of the other pages. How many photos are on each of these?',
        steps: ['On the first 10 pages', 'On the next 10 pages', 'Photos that are left', 'Pages that are left', 'Photos on one page'],
        unit: 'photos',
    },
    zh: {
        text: '米娅把100张照片放进一本30页的相册。前10页每页放3张，接下来的10页每页放4张，其余的页每页放的一样多。其余的页每页放多少张？',
        steps: ['前10页的照片', '接下来10页的照片', '剩下的照片', '剩下的页数', '一页的照片'],
        unit: '张照片',
    },
    es: {
        text: 'Mia pone 100 fotos en un álbum de 30 páginas. Pone 3 fotos en cada una de las 10 primeras páginas y 4 en cada una de las 10 siguientes. En las demás páginas pone el mismo número. ¿Cuántas fotos hay en cada una de estas?',
        steps: ['En las 10 primeras', 'En las 10 siguientes', 'Fotos que quedan', 'Páginas que quedan', 'Fotos en una página'],
        unit: 'fotos',
    },
    hi: {
        text: 'मिया 30 पन्नों के एल्बम में 100 फ़ोटो लगाती है। पहले 10 पन्नों पर वह 3-3 और अगले 10 पन्नों पर 4-4 फ़ोटो लगाती है। बाकी हर पन्ने पर वह बराबर फ़ोटो लगाती है। इनमें से हर पन्ने पर कितने फ़ोटो हैं?',
        steps: ['पहले 10 पन्नों पर', 'अगले 10 पन्नों पर', 'बचे हुए फ़ोटो', 'बचे हुए पन्ने', 'एक पन्ने पर फ़ोटो'],
        unit: 'फ़ोटो',
    },
    ro: {
        text: 'Mia pune 100 de fotografii într-un album cu 30 de pagini. Pune câte 3 pe primele 10 pagini și câte 4 pe următoarele 10 pagini. Pe celelalte pagini pune la fel de multe pe fiecare. Câte fotografii sunt pe fiecare dintre acestea?',
        steps: ['Pe primele 10 pagini', 'Pe următoarele 10 pagini', 'Fotografiile rămase', 'Paginile rămase', 'Fotografiile de pe o pagină'],
        unit: 'fotografii',
    },
    de: {
        text: 'Mia klebt 100 Fotos in ein Album mit 30 Seiten. Sie klebt auf jede der ersten 10 Seiten 3 Fotos und auf jede der nächsten 10 Seiten 4 Fotos. Auf jede der anderen Seiten klebt sie gleich viele. Wie viele Fotos sind auf jeder von diesen?',
        steps: ['Auf den ersten 10 Seiten', 'Auf den nächsten 10 Seiten', 'Fotos, die übrig sind', 'Seiten, die übrig sind', 'Fotos auf einer Seite'],
        unit: 'Fotos',
    },
};
