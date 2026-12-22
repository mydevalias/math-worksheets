// Retold from "Amusements in Mathematics" by H. E. Dudeney (1917), puzzle 30. Public domain.
export default {
    answer: 12,
    en: {
        text: 'You throw 5 coins at the same time. There are 32 ways they can land (each coin heads or tails). In how many of those ways do at least 4 coins show the same side?',
        unit: 'ways',
        steps: [
            'Each coin lands in 2 ways, so 5 coins land in 2 x 2 x 2 x 2 x 2 = 32 ways.',
            'All 5 heads: 1 way. Exactly 4 heads: the one tail can be any of the 5 coins, 5 ways.',
            'The same for tails: 1 + 5 ways.',
            '1 + 5 + 1 + 5 = 12 ways.',
        ],
    },
    zh: {
        text: '你同时扔5枚硬币。它们落下有32种情况（每枚是正面或反面）。其中有多少种情况至少有4枚硬币是同一面？',
        unit: '种',
        steps: [
            '每枚硬币有2种落法，5枚就是 2 x 2 x 2 x 2 x 2 = 32 种。',
            '5枚都是正面：1种。正好4枚正面：那枚反面可以是5枚中的任何一枚，5种。',
            '反面也一样：1 + 5 种。',
            '1 + 5 + 1 + 5 = 12 种。',
        ],
    },
    es: {
        text: 'Lanzas 5 monedas a la vez. Pueden caer de 32 formas (cada moneda cara o cruz). ¿En cuántas de esas formas muestran al menos 4 monedas el mismo lado?',
        unit: 'formas',
        steps: [
            'Cada moneda cae de 2 formas, así que 5 monedas caen de 2 x 2 x 2 x 2 x 2 = 32 formas.',
            'Las 5 cara: 1 forma. Exactamente 4 caras: la cruz puede ser cualquiera de las 5 monedas, 5 formas.',
            'Lo mismo con cruces: 1 + 5 formas.',
            '1 + 5 + 1 + 5 = 12 formas.',
        ],
    },
    hi: {
        text: 'तुम एक साथ 5 सिक्के उछालते हो। वे 32 तरह से गिर सकते हैं (हर सिक्का चित या पट)। इनमें से कितने तरीकों में कम से कम 4 सिक्कों पर एक ही तरफ़ दिखती है?',
        unit: 'तरीके',
        steps: [
            'हर सिक्का 2 तरह से गिरता है, तो 5 सिक्के 2 x 2 x 2 x 2 x 2 = 32 तरह से।',
            'पाँचों चित: 1 तरीका। ठीक 4 चित: पट वाला सिक्का 5 में से कोई भी हो सकता है, 5 तरीके।',
            'पट के लिए भी ऐसा ही: 1 + 5 तरीके।',
            '1 + 5 + 1 + 5 = 12 तरीके।',
        ],
    },
    ro: {
        text: 'Arunci 5 monede deodată. Pot cădea în 32 de feluri (fiecare monedă cap sau pajură). În câte dintre aceste feluri arată cel puțin 4 monede aceeași față?',
        unit: 'feluri',
        steps: [
            'Fiecare monedă cade în 2 feluri, deci 5 monede cad în 2 x 2 x 2 x 2 x 2 = 32 de feluri.',
            'Toate 5 cap: 1 fel. Exact 4 cap: pajura poate fi oricare dintre cele 5 monede, 5 feluri.',
            'La fel pentru pajură: 1 + 5 feluri.',
            '1 + 5 + 1 + 5 = 12 feluri.',
        ],
    },
    de: {
        text: 'Du wirfst 5 Münzen gleichzeitig. Sie können auf 32 Arten fallen (jede Münze Kopf oder Zahl). Bei wie vielen dieser Arten zeigen mindestens 4 Münzen dieselbe Seite?',
        unit: 'Arten',
        steps: [
            'Jede Münze fällt auf 2 Arten, also fallen 5 Münzen auf 2 x 2 x 2 x 2 x 2 = 32 Arten.',
            'Alle 5 Kopf: 1 Art. Genau 4 Kopf: Die Zahl kann jede der 5 Münzen sein, 5 Arten.',
            'Dasselbe für Zahl: 1 + 5 Arten.',
            '1 + 5 + 1 + 5 = 12 Arten.',
        ],
    },
};
