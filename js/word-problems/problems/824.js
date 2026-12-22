// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 824.
export default {
    sums: ['14 x 2 = 28', '14 + 28 = 42', '74 - 42 = 32'],
    en: {
        text: 'There are 74 apples in a basket. Eva takes 14 apples. Sam takes twice as many as Eva. How many apples are left?',
        steps: ['Apples Sam takes', 'Apples they take together', 'Apples that are left'],
        unit: 'apples',
    },
    zh: {
        text: '篮子里有74个苹果。伊娃拿走14个，萨姆拿走的是伊娃的两倍。还剩多少个苹果？',
        steps: ['萨姆拿走的苹果', '两人一共拿走的', '剩下的苹果'],
        unit: '个苹果',
    },
    es: {
        text: 'En una cesta hay 74 manzanas. Eva coge 14. Sam coge el doble que Eva. ¿Cuántas manzanas quedan?',
        steps: ['Manzanas que coge Sam', 'Manzanas que cogen los dos', 'Manzanas que quedan'],
        unit: 'manzanas',
    },
    hi: {
        text: 'एक टोकरी में 74 सेब हैं। ईवा 14 सेब लेती है। सैम ईवा से दुगुने सेब लेता है। कितने सेब बचे?',
        steps: ['सैम के लिए हुए सेब', 'दोनों ने मिलाकर लिए', 'बचे हुए सेब'],
        unit: 'सेब',
    },
    ro: {
        text: 'Într-un coș sunt 74 de mere. Eva ia 14 mere. Sam ia de două ori mai multe decât Eva. Câte mere rămân?',
        steps: ['Merele luate de Sam', 'Merele luate de amândoi', 'Merele rămase'],
        unit: 'mere',
    },
    de: {
        text: 'In einem Korb sind 74 Äpfel. Eva nimmt 14 Äpfel. Sam nimmt doppelt so viele wie Eva. Wie viele Äpfel sind noch da?',
        steps: ['Äpfel, die Sam nimmt', 'Äpfel, die beide zusammen nehmen', 'Äpfel, die übrig sind'],
        unit: 'Äpfel',
    },
};
