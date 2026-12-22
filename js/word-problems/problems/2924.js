// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2924.
export default {
    sums: ['4 x 10 = 40', '6 x 15 = 90', '40 + 90 = 130'],
    en: {
        text: 'Ben has 4 books with 10 stamps each and 6 books with 15 stamps each. How many stamps does Ben have?',
        steps: ['Stamps in the first 4 books', 'Stamps in the other 6 books', 'All the stamps'],
        unit: 'stamps',
    },
    zh: {
        text: '本有4本集邮册，每本10张邮票，还有6本，每本15张邮票。本一共有多少张邮票？',
        steps: ['前4本里的邮票', '另外6本里的邮票', '所有的邮票'],
        unit: '张邮票',
    },
    es: {
        text: 'Ben tiene 4 álbumes con 10 sellos cada uno y 6 álbumes con 15 sellos cada uno. ¿Cuántos sellos tiene Ben?',
        steps: ['Sellos de los 4 primeros álbumes', 'Sellos de los otros 6', 'Todos los sellos'],
        unit: 'sellos',
    },
    hi: {
        text: 'बेन के पास 10-10 डाक टिकटों वाली 4 किताबें और 15-15 डाक टिकटों वाली 6 किताबें हैं। बेन के पास कुल कितने डाक टिकट हैं?',
        steps: ['पहली 4 किताबों के टिकट', 'बाकी 6 किताबों के टिकट', 'सारे टिकट'],
        unit: 'डाक टिकट',
    },
    ro: {
        text: 'Ben are 4 albume cu câte 10 timbre și 6 albume cu câte 15 timbre. Câte timbre are Ben?',
        steps: ['Timbrele din primele 4 albume', 'Timbrele din celelalte 6 albume', 'Toate timbrele'],
        unit: 'timbre',
    },
    de: {
        text: 'Ben hat 4 Alben mit je 10 Briefmarken und 6 Alben mit je 15 Briefmarken. Wie viele Briefmarken hat Ben?',
        steps: ['Briefmarken in den ersten 4 Alben', 'Briefmarken in den anderen 6 Alben', 'Alle Briefmarken'],
        unit: 'Briefmarken',
    },
};
