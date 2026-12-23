// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 4687.
export default {
    sums: ['20 - 12 = 8', '8 - 5 = 3', '8 + 3 = 11'],
    en: {
        text: 'Tom washes 20 shirts and 8 pairs of trousers. He folds 12 shirts and 5 pairs of trousers. How many pieces of clothing must he still fold?',
        steps: ['Shirts still to fold', 'Trousers still to fold', 'Both together'],
        unit: 'pieces of clothing',
    },
    zh: {
        text: '汤姆洗了20件衬衫和8条裤子。他叠好了12件衬衫和5条裤子。他还要叠多少件衣服？',
        steps: ['还要叠的衬衫', '还要叠的裤子', '一共'],
        unit: '件衣服',
    },
    es: {
        text: 'Tom lava 20 camisas y 8 pantalones. Dobla 12 camisas y 5 pantalones. ¿Cuántas prendas le faltan por doblar?',
        steps: ['Camisas por doblar', 'Pantalones por doblar', 'Todo junto'],
        unit: 'prendas',
    },
    hi: {
        text: 'टॉम 20 कमीज़ें और 8 पैंट धोता है। वह 12 कमीज़ें और 5 पैंट तह कर लेता है। उसे और कितने कपड़े तह करने हैं?',
        steps: ['बाकी कमीज़ें', 'बाकी पैंट', 'दोनों मिलाकर'],
        unit: 'कपड़े',
    },
    ro: {
        text: 'Tom spală 20 de cămăși și 8 perechi de pantaloni. Împăturește 12 cămăși și 5 perechi de pantaloni. Câte haine mai are de împăturit?',
        steps: ['Cămășile rămase', 'Pantalonii rămași', 'Toate împreună'],
        unit: 'haine',
    },
    de: {
        text: 'Tom wäscht 20 Hemden und 8 Hosen. Er faltet 12 Hemden und 5 Hosen. Wie viele Kleidungsstücke muss er noch falten?',
        steps: ['Hemden, die er noch falten muss', 'Hosen, die er noch falten muss', 'Beides zusammen'],
        unit: 'Kleidungsstücke',
    },
};
