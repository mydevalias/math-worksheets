// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1162.
export default {
    sums: ['5 x 12 = 60', '2 x 12 = 24', '7 x 2 = 14', '24 + 7 + 14 = 45', '60 - 45 = 15'],
    en: {
        text: 'Ana bakes 5 boxes of 12 cookies. Her teacher buys 2 boxes. Ben buys 7 cookies and Mia buys twice as many as Ben. How many cookies does Ana have left?',
        steps: ['All the cookies', 'Cookies for the teacher', 'Cookies for Mia', 'Cookies she sells', 'Cookies that are left'],
        unit: 'cookies',
    },
    zh: {
        text: '安娜烤了5盒饼干，每盒12块。老师买了2盒，本买了7块，米娅买的是本的两倍。安娜还剩多少块饼干？',
        steps: ['所有的饼干', '老师买的', '米娅买的', '一共卖出的', '剩下的饼干'],
        unit: '块饼干',
    },
    es: {
        text: 'Ana hornea 5 cajas de 12 galletas. Su maestra compra 2 cajas. Ben compra 7 galletas y Mia compra el doble que Ben. ¿Cuántas galletas le quedan a Ana?',
        steps: ['Todas las galletas', 'Galletas de la maestra', 'Galletas de Mia', 'Galletas que vende', 'Galletas que quedan'],
        unit: 'galletas',
    },
    hi: {
        text: 'आना 12-12 बिस्कुट के 5 डिब्बे बनाती है। उसकी शिक्षिका 2 डिब्बे खरीदती हैं। बेन 7 बिस्कुट और मिया बेन से दुगुने खरीदती है। आना के पास कितने बिस्कुट बचे?',
        steps: ['सारे बिस्कुट', 'शिक्षिका के बिस्कुट', 'मिया के बिस्कुट', 'बेचे हुए बिस्कुट', 'बचे हुए बिस्कुट'],
        unit: 'बिस्कुट',
    },
    ro: {
        text: 'Ana coace 5 cutii cu câte 12 biscuiți. Învățătoarea ei cumpără 2 cutii. Ben cumpără 7 biscuiți, iar Mia cumpără de două ori mai mulți decât Ben. Câți biscuiți îi rămân Anei?',
        steps: ['Toți biscuiții', 'Biscuiții învățătoarei', 'Biscuiții Miei', 'Biscuiții vânduți', 'Biscuiții rămași'],
        unit: 'biscuiți',
    },
    de: {
        text: 'Ana backt 5 Schachteln mit je 12 Keksen. Ihre Lehrerin kauft 2 Schachteln. Ben kauft 7 Kekse und Mia kauft doppelt so viele wie Ben. Wie viele Kekse hat Ana noch?',
        steps: ['Alle Kekse', 'Kekse für die Lehrerin', 'Kekse für Mia', 'Verkaufte Kekse', 'Kekse, die übrig sind'],
        unit: 'Kekse',
    },
};
