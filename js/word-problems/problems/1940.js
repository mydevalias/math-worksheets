// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1940.
export default {
    sums: ['43 x 2 = 86', '8 x 3 = 24', '8 + 24 = 32', '86 - 32 = 54'],
    en: {
        text: 'Half of Tom\'s money is 43 dollars. He gives 8 dollars to Mia and 3 times as much to Eva. How much money does Tom have left?',
        steps: ['All of Tom\'s money', 'Money for Eva', 'Money he gives away', 'Money that is left'],
        unit: 'dollars',
    },
    zh: {
        text: '汤姆的钱的一半是43元。他给米娅8元，给伊娃的钱是米娅的3倍。汤姆还剩多少钱？',
        steps: ['汤姆所有的钱', '给伊娃的钱', '一共给出的钱', '剩下的钱'],
        unit: '元',
    },
    es: {
        text: 'La mitad del dinero de Tom son 43 euros. Le da 8 euros a Mia y 3 veces esa cantidad a Eva. ¿Cuánto dinero le queda a Tom?',
        steps: ['Todo el dinero de Tom', 'Dinero para Eva', 'Dinero que regala', 'Dinero que queda'],
        unit: 'euros',
    },
    hi: {
        text: 'टॉम के आधे रुपये 43 रुपये हैं। वह 8 रुपये मिया को और उसके 3 गुना रुपये ईवा को देता है। टॉम के पास कितने रुपये बचे?',
        steps: ['टॉम के सारे रुपये', 'ईवा के रुपये', 'दिए हुए रुपये', 'बचे हुए रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Jumătate din banii lui Tom înseamnă 43 de lei. Îi dă 8 lei Miei și de 3 ori mai mult Evei. Câți lei îi rămân lui Tom?',
        steps: ['Toți banii lui Tom', 'Banii pentru Eva', 'Banii pe care îi dă', 'Banii rămași'],
        unit: 'lei',
    },
    de: {
        text: 'Die Hälfte von Toms Geld sind 43 Euro. Er gibt Mia 8 Euro und Eva 3-mal so viel. Wie viel Geld hat Tom noch?',
        steps: ['Toms ganzes Geld', 'Geld für Eva', 'Geld, das er verschenkt', 'Geld, das übrig ist'],
        unit: 'Euro',
    },
};
