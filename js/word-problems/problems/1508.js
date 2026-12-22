// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1508.
export default {
    sums: ['40 : 2 = 20', '20 + 4 = 24', '24 x 3 = 72', '24 + 72 = 96'],
    en: {
        text: 'Tom has 40 dollars. Ben has 4 dollars more than half of Tom\'s money. Leo has 3 times as much as Ben. How much money do Ben and Leo have together?',
        steps: ['Half of Tom\'s money', 'Money Ben has', 'Money Leo has', 'Ben and Leo together'],
        unit: 'dollars',
    },
    zh: {
        text: '汤姆有40元。本的钱比汤姆的一半多4元。利奥的钱是本的3倍。本和利奥一共有多少钱？',
        steps: ['汤姆的钱的一半', '本的钱', '利奥的钱', '本和利奥一共'],
        unit: '元',
    },
    es: {
        text: 'Tom tiene 40 euros. Ben tiene 4 euros más que la mitad del dinero de Tom. Leo tiene 3 veces lo que tiene Ben. ¿Cuánto dinero tienen Ben y Leo juntos?',
        steps: ['La mitad del dinero de Tom', 'Dinero de Ben', 'Dinero de Leo', 'Ben y Leo juntos'],
        unit: 'euros',
    },
    hi: {
        text: 'टॉम के पास 40 रुपये हैं। बेन के पास टॉम के आधे से 4 रुपये ज़्यादा हैं। लियो के पास बेन के 3 गुना रुपये हैं। बेन और लियो के पास मिलाकर कितने रुपये हैं?',
        steps: ['टॉम के आधे रुपये', 'बेन के रुपये', 'लियो के रुपये', 'बेन और लियो मिलाकर'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Tom are 40 de lei. Ben are cu 4 lei mai mult decât jumătate din banii lui Tom. Leo are de 3 ori mai mult decât Ben. Câți lei au Ben și Leo împreună?',
        steps: ['Jumătate din banii lui Tom', 'Banii lui Ben', 'Banii lui Leo', 'Ben și Leo împreună'],
        unit: 'lei',
    },
    de: {
        text: 'Tom hat 40 Euro. Ben hat 4 Euro mehr als die Hälfte von Toms Geld. Leo hat 3-mal so viel wie Ben. Wie viel Geld haben Ben und Leo zusammen?',
        steps: ['Die Hälfte von Toms Geld', 'Geld von Ben', 'Geld von Leo', 'Ben und Leo zusammen'],
        unit: 'Euro',
    },
};
