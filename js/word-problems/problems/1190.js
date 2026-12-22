// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1190.
export default {
    sums: ['345 : 15 = 23', '5 x 2 = 10', '4 x 1 = 4', '10 + 4 = 14', '23 - 14 = 9', '9 : 3 = 3'],
    en: {
        text: 'Nina scores 345 points in 15 basketball games, the same number in every game. In each game she scores 4 baskets worth 1 point and 5 baskets worth 2 points. All her other baskets are worth 3 points. How many baskets worth 3 points does she score in a game?',
        steps: ['Points in one game', 'Points from baskets worth 2', 'Points from baskets worth 1', 'These two together', 'Points that are left', 'Baskets worth 3 points'],
        unit: 'baskets',
    },
    zh: {
        text: '妮娜在15场篮球赛中得了345分，每场得分一样多。每场她投进4个1分球和5个2分球，其余的都是3分球。她每场投进多少个3分球？',
        steps: ['一场的得分', '2分球的得分', '1分球的得分', '这两种一共', '剩下的分数', '3分球的个数'],
        unit: '个球',
    },
    es: {
        text: 'Nina marca 345 puntos en 15 partidos de baloncesto, los mismos en cada partido. En cada uno mete 4 canastas de 1 punto y 5 canastas de 2 puntos. Todas las demás son de 3 puntos. ¿Cuántas canastas de 3 puntos mete en un partido?',
        steps: ['Puntos en un partido', 'Puntos de las canastas de 2', 'Puntos de las canastas de 1', 'Estas dos juntas', 'Puntos que quedan', 'Canastas de 3 puntos'],
        unit: 'canastas',
    },
    hi: {
        text: 'नीना बास्केटबॉल के 15 मैचों में 345 अंक बनाती है, हर मैच में बराबर। हर मैच में वह 1 अंक वाले 4 गोल और 2 अंक वाले 5 गोल करती है। बाकी सब गोल 3 अंक वाले हैं। वह एक मैच में 3 अंक वाले कितने गोल करती है?',
        steps: ['एक मैच के अंक', '2 अंक वाले गोलों के अंक', '1 अंक वाले गोलों के अंक', 'ये दोनों मिलाकर', 'बचे हुए अंक', '3 अंक वाले गोल'],
        unit: 'गोल',
    },
    ro: {
        text: 'Nina face 345 de puncte în 15 meciuri de baschet, la fel de multe în fiecare meci. În fiecare meci înscrie 4 coșuri de 1 punct și 5 coșuri de 2 puncte. Toate celelalte coșuri sunt de 3 puncte. Câte coșuri de 3 puncte înscrie într-un meci?',
        steps: ['Punctele dintr-un meci', 'Punctele din coșurile de 2', 'Punctele din coșurile de 1', 'Acestea două împreună', 'Punctele rămase', 'Coșurile de 3 puncte'],
        unit: 'coșuri',
    },
    de: {
        text: 'Nina macht in 15 Basketballspielen 345 Punkte, in jedem Spiel gleich viele. In jedem Spiel wirft sie 4 Körbe zu 1 Punkt und 5 Körbe zu 2 Punkten. Alle anderen Körbe sind 3 Punkte wert. Wie viele Körbe zu 3 Punkten wirft sie in einem Spiel?',
        steps: ['Punkte in einem Spiel', 'Punkte mit Körben zu 2', 'Punkte mit Körben zu 1', 'Diese beiden zusammen', 'Punkte, die übrig sind', 'Körbe zu 3 Punkten'],
        unit: 'Körbe',
    },
};
