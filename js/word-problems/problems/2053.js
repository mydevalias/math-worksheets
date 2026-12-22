// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2053.
export default {
    sums: ['500 : 2 = 250', '250 : 10 = 25', '250 : 5 = 50', '25 + 50 = 75'],
    en: {
        text: 'Emma reads a book with 500 pages. She reads the first half at 10 pages a day and the second half at 5 pages a day. How many days does she need for the whole book?',
        steps: ['Pages in half of the book', 'Days for the first half', 'Days for the second half', 'All the days'],
        unit: 'days',
    },
    zh: {
        text: '艾玛读一本500页的书。前一半每天读10页，后一半每天读5页。她读完整本书需要多少天？',
        steps: ['半本书的页数', '前一半用的天数', '后一半用的天数', '一共的天数'],
        unit: '天',
    },
    es: {
        text: 'Emma lee un libro de 500 páginas. Lee la primera mitad a 10 páginas por día y la segunda mitad a 5 páginas por día. ¿Cuántos días necesita para todo el libro?',
        steps: ['Páginas de medio libro', 'Días para la primera mitad', 'Días para la segunda mitad', 'Todos los días'],
        unit: 'días',
    },
    hi: {
        text: 'एमा 500 पन्नों की एक किताब पढ़ती है। पहला आधा हिस्सा वह रोज़ 10 पन्ने और दूसरा आधा हिस्सा रोज़ 5 पन्ने पढ़ती है। पूरी किताब पढ़ने में उसे कितने दिन लगते हैं?',
        steps: ['आधी किताब के पन्ने', 'पहले आधे हिस्से के दिन', 'दूसरे आधे हिस्से के दिन', 'सारे दिन'],
        unit: 'दिन',
    },
    ro: {
        text: 'Emma citește o carte de 500 de pagini. Prima jumătate o citește cu 10 pagini pe zi, iar a doua jumătate cu 5 pagini pe zi. De câte zile are nevoie pentru toată cartea?',
        steps: ['Paginile din jumătate de carte', 'Zilele pentru prima jumătate', 'Zilele pentru a doua jumătate', 'Toate zilele'],
        unit: 'zile',
    },
    de: {
        text: 'Emma liest ein Buch mit 500 Seiten. Die erste Hälfte liest sie mit 10 Seiten am Tag und die zweite Hälfte mit 5 Seiten am Tag. Wie viele Tage braucht sie für das ganze Buch?',
        steps: ['Seiten im halben Buch', 'Tage für die erste Hälfte', 'Tage für die zweite Hälfte', 'Alle Tage'],
        unit: 'Tage',
    },
};
