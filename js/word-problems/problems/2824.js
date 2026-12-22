// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2824.
export default {
    sums: ['50 + 25 = 75', '75 x 10 = 750', '750 - 720 = 30', '30 : 10 = 3'],
    en: {
        text: 'A shop gets 50 boxes of apples on Saturday and 25 boxes on Sunday. There are 10 apples in each box. It sells 720 apples. How many full boxes are left?',
        steps: ['All the boxes', 'All the apples', 'Apples that are left', '10 apples in one box'],
        unit: 'boxes',
    },
    zh: {
        text: '商店星期六收到50箱苹果，星期天收到25箱，每箱10个。商店卖出720个苹果。还剩多少整箱？',
        steps: ['所有的箱数', '所有的苹果', '剩下的苹果', '一箱10个'],
        unit: '箱',
    },
    es: {
        text: 'Una tienda recibe 50 cajas de manzanas el sábado y 25 el domingo. En cada caja hay 10 manzanas. Vende 720 manzanas. ¿Cuántas cajas llenas quedan?',
        steps: ['Todas las cajas', 'Todas las manzanas', 'Manzanas que quedan', '10 manzanas en una caja'],
        unit: 'cajas',
    },
    hi: {
        text: 'एक दुकान में शनिवार को सेब की 50 पेटियाँ और रविवार को 25 पेटियाँ आती हैं। हर पेटी में 10 सेब हैं। दुकान 720 सेब बेचती है। कितनी भरी पेटियाँ बचीं?',
        steps: ['सारी पेटियाँ', 'सारे सेब', 'बचे हुए सेब', 'एक पेटी में 10 सेब'],
        unit: 'पेटियाँ',
    },
    ro: {
        text: 'Un magazin primește 50 de lăzi cu mere sâmbătă și 25 duminică. În fiecare ladă sunt 10 mere. Vinde 720 de mere. Câte lăzi pline rămân?',
        steps: ['Toate lăzile', 'Toate merele', 'Merele rămase', '10 mere într-o ladă'],
        unit: 'lăzi',
    },
    de: {
        text: 'Ein Laden bekommt am Samstag 50 Kisten Äpfel und am Sonntag 25. In jeder Kiste sind 10 Äpfel. Er verkauft 720 Äpfel. Wie viele volle Kisten bleiben übrig?',
        steps: ['Alle Kisten', 'Alle Äpfel', 'Äpfel, die übrig bleiben', '10 Äpfel in einer Kiste'],
        unit: 'Kisten',
    },
};
