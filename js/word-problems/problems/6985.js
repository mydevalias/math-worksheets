// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6985.
export default {
    sums: ['400 + 150 = 550', '400 + 550 = 950', '950 - 20 = 930', '20 x 2 = 40', '930 + 40 = 970', '1000 - 970 = 30'],
    en: {
        text: 'Ana and Eva write a story of 1000 words together. Ana writes 400 words. Eva writes 150 words more than Ana. Then they take out 20 words and put in twice as many new words as they took out. How many words are still missing?',
        steps: ['Words Eva writes', 'Both together', 'After they take out 20 words', 'New words', 'Words they have now', 'Words that are missing'],
        unit: 'words',
    },
    zh: {
        text: '安娜和伊娃要一起写一个1000个词的故事。安娜写了400个词，伊娃比安娜多写150个词。后来她们删掉20个词，又加进新词，新词数是删掉的两倍。还差多少个词？',
        steps: ['伊娃写的词', '两人一共', '删掉20个词以后', '新加的词', '现在一共的词', '还差的词'],
        unit: '个词',
    },
    es: {
        text: 'Ana y Eva escriben juntas un cuento de 1000 palabras. Ana escribe 400 palabras. Eva escribe 150 palabras más que Ana. Luego quitan 20 palabras y añaden el doble de las que quitaron. ¿Cuántas palabras faltan todavía?',
        steps: ['Palabras de Eva', 'Las dos juntas', 'Después de quitar 20', 'Palabras nuevas', 'Palabras que tienen ahora', 'Palabras que faltan'],
        unit: 'palabras',
    },
    hi: {
        text: 'आना और ईवा मिलकर 1000 शब्दों की कहानी लिखती हैं। आना 400 शब्द लिखती है। ईवा आना से 150 शब्द ज़्यादा लिखती है। फिर वे 20 शब्द हटाती हैं और उससे दुगुने नए शब्द जोड़ती हैं। अब भी कितने शब्द कम हैं?',
        steps: ['ईवा के शब्द', 'दोनों मिलाकर', '20 शब्द हटाने के बाद', 'नए शब्द', 'अब कुल शब्द', 'इतने शब्द कम हैं'],
        unit: 'शब्द',
    },
    ro: {
        text: 'Ana și Eva scriu împreună o poveste de 1000 de cuvinte. Ana scrie 400 de cuvinte. Eva scrie cu 150 de cuvinte mai mult decât Ana. Apoi șterg 20 de cuvinte și adaugă de două ori mai multe decât au șters. Câte cuvinte mai lipsesc?',
        steps: ['Cuvintele Evei', 'Amândouă împreună', 'După ce au șters 20', 'Cuvintele noi', 'Cuvintele pe care le au acum', 'Cuvintele care lipsesc'],
        unit: 'cuvinte',
    },
    de: {
        text: 'Ana und Eva schreiben zusammen eine Geschichte mit 1000 Wörtern. Ana schreibt 400 Wörter. Eva schreibt 150 Wörter mehr als Ana. Dann streichen sie 20 Wörter und schreiben doppelt so viele neue dazu, wie sie gestrichen haben. Wie viele Wörter fehlen noch?',
        steps: ['Wörter von Eva', 'Beide zusammen', 'Nachdem sie 20 Wörter gestrichen haben', 'Neue Wörter', 'Wörter, die sie jetzt haben', 'Wörter, die fehlen'],
        unit: 'Wörter',
    },
};
