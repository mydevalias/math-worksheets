// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1414.
export default {
    sums: ['30 x 2 = 60', '20 x 2 = 40', '60 x 10 : 100 = 6', '30 + 60 + 6 = 96', '20 + 40 + 16 = 76', '96 x 2 = 192', '76 x 3 = 228', '192 + 228 = 420'],
    en: {
        text: 'On the first day Mia sells 30 tulips and 20 roses. On the second day she sells twice as many of both. On the third day she sells only 10% of the tulips of the second day, and 16 roses. A tulip costs 2 dollars and a rose costs 3 dollars. How much money does she get?',
        steps: ['Tulips on the second day', 'Roses on the second day', 'Tulips on the third day', 'All the tulips', 'All the roses', 'Money for the tulips', 'Money for the roses', 'All the money'],
        unit: 'dollars',
    },
    zh: {
        text: '第一天米娅卖出30朵郁金香和20朵玫瑰。第二天两种花都卖出两倍。第三天只卖出第二天郁金香的10%，还有16朵玫瑰。一朵郁金香2元，一朵玫瑰3元。她一共收到多少钱？',
        steps: ['第二天的郁金香', '第二天的玫瑰', '第三天的郁金香', '所有的郁金香', '所有的玫瑰', '郁金香的钱', '玫瑰的钱', '一共的钱'],
        unit: '元',
    },
    es: {
        text: 'El primer día Mia vende 30 tulipanes y 20 rosas. El segundo día vende el doble de cada flor. El tercer día vende solo el 10% de los tulipanes del segundo día, y 16 rosas. Un tulipán cuesta 2 euros y una rosa, 3 euros. ¿Cuánto dinero recibe?',
        steps: ['Tulipanes del segundo día', 'Rosas del segundo día', 'Tulipanes del tercer día', 'Todos los tulipanes', 'Todas las rosas', 'Dinero por los tulipanes', 'Dinero por las rosas', 'Todo el dinero'],
        unit: 'euros',
    },
    hi: {
        text: 'पहले दिन मिया 30 कमल और 20 गुलाब बेचती है। दूसरे दिन वह दोनों दुगुने बेचती है। तीसरे दिन वह दूसरे दिन के कमलों का केवल 10% और 16 गुलाब बेचती है। एक कमल 2 रुपये का और एक गुलाब 3 रुपये का है। उसे कुल कितने रुपये मिलते हैं?',
        steps: ['दूसरे दिन के कमल', 'दूसरे दिन के गुलाब', 'तीसरे दिन के कमल', 'सारे कमल', 'सारे गुलाब', 'कमलों के रुपये', 'गुलाबों के रुपये', 'सारे रुपये'],
        unit: 'रुपये',
    },
    ro: {
        text: 'În prima zi Mia vinde 30 de lalele și 20 de trandafiri. A doua zi vinde dublu din fiecare. A treia zi vinde doar 10% din lalelele din a doua zi și 16 trandafiri. O lalea costă 2 lei, iar un trandafir costă 3 lei. Câți lei primește?',
        steps: ['Lalelele din a doua zi', 'Trandafirii din a doua zi', 'Lalelele din a treia zi', 'Toate lalelele', 'Toți trandafirii', 'Banii pe lalele', 'Banii pe trandafiri', 'Toți banii'],
        unit: 'lei',
    },
    de: {
        text: 'Am ersten Tag verkauft Mia 30 Tulpen und 20 Rosen. Am zweiten Tag verkauft sie von beiden doppelt so viele. Am dritten Tag verkauft sie nur 10% der Tulpen vom zweiten Tag und 16 Rosen. Eine Tulpe kostet 2 Euro und eine Rose kostet 3 Euro. Wie viel Geld bekommt sie?',
        steps: ['Tulpen am zweiten Tag', 'Rosen am zweiten Tag', 'Tulpen am dritten Tag', 'Alle Tulpen', 'Alle Rosen', 'Geld für die Tulpen', 'Geld für die Rosen', 'Das ganze Geld'],
        unit: 'Euro',
    },
};
