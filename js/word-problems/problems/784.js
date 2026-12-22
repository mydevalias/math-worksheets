// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 784.
export default {
    sums: ['8 x 3 = 24', '24 x 2 = 48', '8 + 24 = 32', '32 : 2 = 16', '16 - 3 = 13', '48 - 13 = 35'],
    en: {
        text: 'A zoo has 8 parrots. It has 3 times as many snakes as parrots and twice as many monkeys as snakes. The number of elephants is half of the parrots and snakes together. There are 3 fewer zebras than elephants. How many more monkeys than zebras are there?',
        steps: ['Snakes', 'Monkeys', 'Parrots and snakes together', 'Elephants', 'Zebras', 'The difference'],
        unit: 'animals',
    },
    zh: {
        text: '动物园有8只鹦鹉，蛇的数量是鹦鹉的3倍，猴子是蛇的两倍。大象的数量是鹦鹉和蛇总数的一半，斑马比大象少3只。猴子比斑马多多少只？',
        steps: ['蛇', '猴子', '鹦鹉和蛇一共', '大象', '斑马', '相差多少'],
        unit: '只',
    },
    es: {
        text: 'Un zoo tiene 8 loros. Tiene 3 veces más serpientes que loros y el doble de monos que de serpientes. Los elefantes son la mitad de los loros y serpientes juntos. Hay 3 cebras menos que elefantes. ¿Cuántos monos más que cebras hay?',
        steps: ['Serpientes', 'Monos', 'Loros y serpientes juntos', 'Elefantes', 'Cebras', 'La diferencia'],
        unit: 'animales',
    },
    hi: {
        text: 'एक चिड़ियाघर में 8 तोते हैं। साँप तोतों के 3 गुना हैं और बंदर साँपों के दुगुने हैं। हाथी तोतों और साँपों के कुल के आधे हैं। ज़ेब्रा हाथियों से 3 कम हैं। ज़ेब्रा से कितने ज़्यादा बंदर हैं?',
        steps: ['साँप', 'बंदर', 'तोते और साँप मिलाकर', 'हाथी', 'ज़ेब्रा', 'दोनों का अंतर'],
        unit: 'जानवर',
    },
    ro: {
        text: 'O grădină zoologică are 8 papagali. Are de 3 ori mai mulți șerpi decât papagali și de două ori mai multe maimuțe decât șerpi. Elefanții sunt jumătate din papagalii și șerpii la un loc. Zebrele sunt cu 3 mai puține decât elefanții. Cu câte sunt mai multe maimuțe decât zebre?',
        steps: ['Șerpii', 'Maimuțele', 'Papagalii și șerpii împreună', 'Elefanții', 'Zebrele', 'Diferența'],
        unit: 'animale',
    },
    de: {
        text: 'Ein Zoo hat 8 Papageien. Er hat 3-mal so viele Schlangen wie Papageien und doppelt so viele Affen wie Schlangen. Die Zahl der Elefanten ist die Hälfte der Papageien und Schlangen zusammen. Es gibt 3 Zebras weniger als Elefanten. Wie viele Affen gibt es mehr als Zebras?',
        steps: ['Schlangen', 'Affen', 'Papageien und Schlangen zusammen', 'Elefanten', 'Zebras', 'Der Unterschied'],
        unit: 'Tiere',
    },
};
