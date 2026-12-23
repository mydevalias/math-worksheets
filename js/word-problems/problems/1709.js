// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 1709.
export default {
    sums: ['25 x 2 = 50', '8 x 3 = 24', '50 + 24 + 10 = 84', '50 x 2 = 100', '24 : 2 = 12', '10 : 2 = 5', '100 + 12 + 5 = 117', '84 + 117 = 201'],
    en: {
        text: 'The red team scores 25 baskets worth 2 points, 8 baskets worth 3 points and 10 baskets worth 1 point. The blue team scores twice as many baskets worth 2, and half as many baskets worth 3 and worth 1. How many points do both teams score together?',
        steps: ['Red: baskets worth 2', 'Red: baskets worth 3', 'All the red points', 'Blue: twice the points', 'Blue: half the points', 'Blue: half of 10 points', 'All the blue points', 'Both teams together'],
        unit: 'points',
    },
    zh: {
        text: '红队投进25个2分球、8个3分球和10个1分球。蓝队的2分球是红队的两倍，3分球和1分球都是红队的一半。两队一共得多少分？',
        steps: ['红队：2分球', '红队：3分球', '红队的总分', '蓝队：2分球的分是两倍', '蓝队：3分球的分是一半', '蓝队：10分的一半', '蓝队的总分', '两队一共'],
        unit: '分',
    },
    es: {
        text: 'El equipo rojo mete 25 canastas de 2 puntos, 8 de 3 puntos y 10 de 1 punto. El azul mete el doble de canastas de 2, y la mitad de las de 3 y de las de 1. ¿Cuántos puntos hacen los dos equipos juntos?',
        steps: ['Rojo: canastas de 2', 'Rojo: canastas de 3', 'Todos los puntos del rojo', 'Azul: el doble de puntos', 'Azul: la mitad de puntos', 'Azul: la mitad de 10 puntos', 'Todos los puntos del azul', 'Los dos equipos juntos'],
        unit: 'puntos',
    },
    hi: {
        text: 'लाल टीम 2 अंक वाले 25 गोल, 3 अंक वाले 8 गोल और 1 अंक वाले 10 गोल करती है। नीली टीम 2 अंक वाले दुगुने गोल और 3 तथा 1 अंक वाले आधे गोल करती है। दोनों टीमों के कुल कितने अंक हैं?',
        steps: ['लाल: 2 अंक वाले गोल', 'लाल: 3 अंक वाले गोल', 'लाल टीम के सारे अंक', 'नीली: दुगुने अंक', 'नीली: आधे अंक', 'नीली: 10 अंक के आधे', 'नीली टीम के सारे अंक', 'दोनों टीमें मिलाकर'],
        unit: 'अंक',
    },
    ro: {
        text: 'Echipa roșie înscrie 25 de coșuri de 2 puncte, 8 coșuri de 3 puncte și 10 coșuri de 1 punct. Echipa albastră înscrie de două ori mai multe coșuri de 2 și jumătate din cele de 3 și din cele de 1. Câte puncte fac ambele echipe împreună?',
        steps: ['Echipa roșie: coșurile de 2', 'Echipa roșie: coșurile de 3', 'Toate punctele echipei roșii', 'Echipa albastră: dublul punctelor', 'Echipa albastră: jumătate din puncte', 'Echipa albastră: jumătate din 10 puncte', 'Toate punctele echipei albastre', 'Ambele echipe împreună'],
        unit: 'puncte',
    },
    de: {
        text: 'Die rote Mannschaft wirft 25 Körbe zu 2 Punkten, 8 Körbe zu 3 Punkten und 10 Körbe zu 1 Punkt. Die blaue Mannschaft wirft doppelt so viele Körbe zu 2 und halb so viele Körbe zu 3 und zu 1. Wie viele Punkte machen beide Mannschaften zusammen?',
        steps: ['Rot: Körbe zu 2', 'Rot: Körbe zu 3', 'Alle roten Punkte', 'Blau: doppelt so viele Punkte', 'Blau: halb so viele Punkte', 'Blau: die Hälfte von 10 Punkten', 'Alle blauen Punkte', 'Beide Mannschaften zusammen'],
        unit: 'Punkte',
    },
};
