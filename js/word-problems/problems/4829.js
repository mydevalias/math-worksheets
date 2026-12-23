// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4829.
export default {
    sums: ['20 : 5 = 4', '20 - 4 = 16', '16 : 4 x 3 = 12', '16 - 12 = 4'],
    en: {
        text: 'Ben has 20 dollars. He spends 1/5 of it on sweets. Then he spends 3/4 of the rest on a book. How much money does he have left?',
        steps: ['Money for sweets', 'Money left after the sweets', 'Money for the book', 'Money left in the end'],
        unit: 'dollars',
    },
    zh: {
        text: '本有20元。他用1/5买糖，再用剩下的3/4买一本书。他还剩多少钱？',
        steps: ['买糖的钱', '买糖后剩下的钱', '买书的钱', '最后剩下的钱'],
        unit: '元',
    },
    es: {
        text: 'Ben tiene 20 euros. Gasta 1/5 en caramelos. Luego gasta 3/4 del resto en un libro. ¿Cuánto dinero le queda?',
        steps: ['Dinero para caramelos', 'Queda después de los caramelos', 'Dinero para el libro', 'Queda al final'],
        unit: 'euros',
    },
    hi: {
        text: 'बेन के पास 20 रुपये हैं। वह 1/5 टॉफ़ियों पर खर्च करता है। फिर बाकी का 3/4 एक किताब पर खर्च करता है। उसके पास कितने रुपये बचे?',
        steps: ['टॉफ़ियों के रुपये', 'टॉफ़ियों के बाद बचे', 'किताब के रुपये', 'आखिर में बचे'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Ben are 20 de lei. Cheltuiește 1/5 pe bomboane. Apoi cheltuiește 3/4 din rest pe o carte. Câți lei îi rămân?',
        steps: ['Banii pe bomboane', 'Rămași după bomboane', 'Banii pe carte', 'Rămași la sfârșit'],
        unit: 'lei',
    },
    de: {
        text: 'Ben hat 20 Euro. 1/5 davon gibt er für Süßigkeiten aus. Dann gibt er 3/4 vom Rest für ein Buch aus. Wie viel Geld bleibt ihm?',
        steps: ['Geld für Süßigkeiten', 'Rest nach den Süßigkeiten', 'Geld für das Buch', 'Rest am Ende'],
        unit: 'Euro',
    },
};
