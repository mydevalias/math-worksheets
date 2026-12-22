// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6704.
export default {
    sums: ['98 - 43 = 55', '55 + 23 = 78', '78 - 5 = 73', '73 + 7 = 80'],
    en: {
        text: 'A library has 98 books on its shelf. On Wednesday, 43 books are borrowed. On Thursday, 23 books come back and 5 are borrowed. On Friday, 7 books come back. How many books are on the shelf now?',
        steps: ['After Wednesday', '23 books come back on Thursday', '5 books are borrowed on Thursday', 'After Friday'],
        unit: 'books',
    },
    zh: {
        text: '图书馆的书架上有98本书。星期三借出43本。星期四还回23本，又借出5本。星期五还回7本。现在书架上有多少本书？',
        steps: ['星期三以后', '星期四还回23本', '星期四借出5本', '星期五以后'],
        unit: '本书',
    },
    es: {
        text: 'Una biblioteca tiene 98 libros en su estante. El miércoles se prestan 43. El jueves se devuelven 23 y se prestan 5. El viernes se devuelven 7. ¿Cuántos libros hay ahora en el estante?',
        steps: ['Después del miércoles', 'El jueves vuelven 23 libros', 'El jueves se prestan 5 libros', 'Después del viernes'],
        unit: 'libros',
    },
    hi: {
        text: 'एक पुस्तकालय की अलमारी में 98 किताबें हैं। बुधवार को 43 किताबें ली जाती हैं। गुरुवार को 23 किताबें वापस आती हैं और 5 ली जाती हैं। शुक्रवार को 7 किताबें वापस आती हैं। अब अलमारी में कितनी किताबें हैं?',
        steps: ['बुधवार के बाद', 'गुरुवार को 23 किताबें वापस आईं', 'गुरुवार को 5 किताबें ली गईं', 'शुक्रवार के बाद'],
        unit: 'किताबें',
    },
    ro: {
        text: 'O bibliotecă are 98 de cărți pe raft. Miercuri se împrumută 43 de cărți. Joi se aduc înapoi 23 de cărți și se împrumută 5. Vineri se aduc înapoi 7 cărți. Câte cărți sunt acum pe raft?',
        steps: ['După miercuri', 'Joi se întorc 23 de cărți', 'Joi se împrumută 5 cărți', 'După vineri'],
        unit: 'cărți',
    },
    de: {
        text: 'Eine Bücherei hat 98 Bücher im Regal. Am Mittwoch werden 43 Bücher ausgeliehen. Am Donnerstag kommen 23 Bücher zurück und 5 werden ausgeliehen. Am Freitag kommen 7 Bücher zurück. Wie viele Bücher stehen jetzt im Regal?',
        steps: ['Nach dem Mittwoch', '23 Bücher kommen am Donnerstag zurück', '5 Bücher werden am Donnerstag ausgeliehen', 'Nach dem Freitag'],
        unit: 'Bücher',
    },
};
