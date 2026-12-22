// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 2206.
export default {
    sums: ['3 x 36 = 108', '108 : 2 = 54', '36 : 3 = 12', '36 - 12 = 24', '54 + 24 = 78'],
    en: {
        text: 'Ben picks 36 apples. Mia picks 3 times as many. Mia gives half of her apples away. Ben sells one third of his. How many apples do they still have together?',
        steps: ['Apples Mia picks', 'Apples Mia keeps', 'Apples Ben sells', 'Apples Ben keeps', 'Both together'],
        unit: 'apples',
    },
    zh: {
        text: '本摘了36个苹果，米娅摘的是本的3倍。米娅送出一半，本卖掉三分之一。他们一共还有多少个苹果？',
        steps: ['米娅摘的苹果', '米娅留下的苹果', '本卖掉的苹果', '本留下的苹果', '两人一共'],
        unit: '个苹果',
    },
    es: {
        text: 'Ben recoge 36 manzanas. Mia recoge 3 veces esa cantidad. Mia regala la mitad de las suyas. Ben vende un tercio de las suyas. ¿Cuántas manzanas les quedan entre los dos?',
        steps: ['Manzanas de Mia', 'Manzanas que le quedan a Mia', 'Manzanas que vende Ben', 'Manzanas que le quedan a Ben', 'Los dos juntos'],
        unit: 'manzanas',
    },
    hi: {
        text: 'बेन 36 सेब तोड़ता है। मिया उसके 3 गुना तोड़ती है। मिया अपने आधे सेब दे देती है। बेन अपने एक तिहाई बेच देता है। दोनों के पास मिलाकर कितने सेब बचे?',
        steps: ['मिया के तोड़े सेब', 'मिया के बचे सेब', 'बेन के बेचे सेब', 'बेन के बचे सेब', 'दोनों मिलाकर'],
        unit: 'सेब',
    },
    ro: {
        text: 'Ben culege 36 de mere. Mia culege de 3 ori mai multe. Mia dă jumătate din merele ei. Ben vinde o treime din ale lui. Câte mere mai au împreună?',
        steps: ['Merele culese de Mia', 'Merele rămase Miei', 'Merele vândute de Ben', 'Merele rămase lui Ben', 'Amândoi împreună'],
        unit: 'mere',
    },
    de: {
        text: 'Ben pflückt 36 Äpfel. Mia pflückt 3-mal so viele. Mia verschenkt die Hälfte ihrer Äpfel. Ben verkauft ein Drittel von seinen. Wie viele Äpfel haben sie noch zusammen?',
        steps: ['Äpfel, die Mia pflückt', 'Äpfel, die Mia behält', 'Äpfel, die Ben verkauft', 'Äpfel, die Ben behält', 'Beide zusammen'],
        unit: 'Äpfel',
    },
};
