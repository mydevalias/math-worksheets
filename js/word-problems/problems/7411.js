// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 7411.
export default {
    sums: ['24 : 4 = 6', '24 - 6 = 18', '30 : 3 = 10', '30 - 10 = 20', '18 + 20 = 38'],
    en: {
        text: 'Ben has 24 books and gives one fourth of them to the library. Nina has 30 books and gives one third of them to the library. How many books do they still have together?',
        steps: ['Books Ben gives', 'Books Ben keeps', 'Books Nina gives', 'Books Nina keeps', 'Both together'],
        unit: 'books',
    },
    zh: {
        text: '本有24本书，把四分之一送给图书馆。妮娜有30本书，把三分之一送给图书馆。他们一共还有多少本书？',
        steps: ['本送出的书', '本留下的书', '妮娜送出的书', '妮娜留下的书', '两人一共'],
        unit: '本书',
    },
    es: {
        text: 'Ben tiene 24 libros y da un cuarto a la biblioteca. Nina tiene 30 libros y da un tercio a la biblioteca. ¿Cuántos libros les quedan entre los dos?',
        steps: ['Libros que da Ben', 'Libros que le quedan a Ben', 'Libros que da Nina', 'Libros que le quedan a Nina', 'Los dos juntos'],
        unit: 'libros',
    },
    hi: {
        text: 'बेन के पास 24 किताबें हैं और वह एक चौथाई पुस्तकालय को देता है। नीना के पास 30 किताबें हैं और वह एक तिहाई पुस्तकालय को देती है। दोनों के पास मिलाकर अब कितनी किताबें हैं?',
        steps: ['बेन की दी हुई किताबें', 'बेन की बची किताबें', 'नीना की दी हुई किताबें', 'नीना की बची किताबें', 'दोनों मिलाकर'],
        unit: 'किताबें',
    },
    ro: {
        text: 'Ben are 24 de cărți și dă un sfert din ele bibliotecii. Nina are 30 de cărți și dă o treime din ele bibliotecii. Câte cărți mai au împreună?',
        steps: ['Cărțile date de Ben', 'Cărțile rămase lui Ben', 'Cărțile date de Nina', 'Cărțile rămase Ninei', 'Amândoi împreună'],
        unit: 'cărți',
    },
    de: {
        text: 'Ben hat 24 Bücher und gibt ein Viertel davon der Bücherei. Nina hat 30 Bücher und gibt ein Drittel davon der Bücherei. Wie viele Bücher haben sie noch zusammen?',
        steps: ['Bücher, die Ben weggibt', 'Bücher, die Ben behält', 'Bücher, die Nina weggibt', 'Bücher, die Nina behält', 'Beide zusammen'],
        unit: 'Bücher',
    },
};
