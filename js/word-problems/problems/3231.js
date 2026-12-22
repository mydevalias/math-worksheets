// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 3231.
export default {
    sums: ['1920 : 120 = 16', '16 x 150 = 2400', '120 x 2 = 240', '1920 : 240 = 8', '8 x 350 = 2800', '2800 - 2400 = 400'],
    en: {
        text: 'Emma has 1920 grams of clay. A giraffe needs 120 grams and sells for 150 dollars. An elephant needs twice as much clay and sells for 350 dollars. How much more money does she get if she makes only elephants and not only giraffes?',
        steps: ['How many giraffes', 'Money for the giraffes', 'Clay for one elephant', 'How many elephants', 'Money for the elephants', 'The difference'],
        unit: 'dollars',
    },
    zh: {
        text: '艾玛有1920克黏土。做一只长颈鹿要120克，卖150元。做一头大象要用两倍的黏土，卖350元。全部做大象比全部做长颈鹿多卖多少钱？',
        steps: ['能做几只长颈鹿', '长颈鹿的钱', '一头大象的黏土', '能做几头大象', '大象的钱', '相差多少'],
        unit: '元',
    },
    es: {
        text: 'Emma tiene 1920 gramos de arcilla. Una jirafa necesita 120 gramos y se vende a 150 euros. Un elefante necesita el doble de arcilla y se vende a 350 euros. ¿Cuánto dinero más recibe si hace solo elefantes en vez de solo jirafas?',
        steps: ['Cuántas jirafas', 'Dinero por las jirafas', 'Arcilla para un elefante', 'Cuántos elefantes', 'Dinero por los elefantes', 'La diferencia'],
        unit: 'euros',
    },
    hi: {
        text: 'एमा के पास 1920 ग्राम मिट्टी है। एक जिराफ़ में 120 ग्राम लगती है और वह 150 रुपये में बिकता है। एक हाथी में दुगुनी मिट्टी लगती है और वह 350 रुपये में बिकता है। केवल जिराफ़ की जगह केवल हाथी बनाने पर उसे कितने रुपये ज़्यादा मिलेंगे?',
        steps: ['कितने जिराफ़', 'जिराफ़ों के रुपये', 'एक हाथी की मिट्टी', 'कितने हाथी', 'हाथियों के रुपये', 'दोनों का अंतर'],
        unit: 'रुपये',
    },
    ro: {
        text: 'Emma are 1920 de grame de lut. O girafă are nevoie de 120 de grame și se vinde cu 150 de lei. Un elefant are nevoie de două ori mai mult lut și se vinde cu 350 de lei. Cu câți lei primește mai mult dacă face numai elefanți, nu numai girafe?',
        steps: ['Câte girafe', 'Banii pe girafe', 'Lutul pentru un elefant', 'Câți elefanți', 'Banii pe elefanți', 'Diferența'],
        unit: 'lei',
    },
    de: {
        text: 'Emma hat 1920 Gramm Ton. Eine Giraffe braucht 120 Gramm und kostet 150 Euro. Ein Elefant braucht doppelt so viel Ton und kostet 350 Euro. Wie viel Geld bekommt sie mehr, wenn sie nur Elefanten macht und nicht nur Giraffen?',
        steps: ['Wie viele Giraffen', 'Geld für die Giraffen', 'Ton für einen Elefanten', 'Wie viele Elefanten', 'Geld für die Elefanten', 'Der Unterschied'],
        unit: 'Euro',
    },
};
