// Adapted from GSM8K (MIT licence, see ../LICENSE-GSM8K.txt), training problem 6253.
export default {
    sums: ['10 - 1 = 9', '10 x 2 = 20', '20 x 75 : 100 = 15', '20 - 15 = 5', '9 + 5 = 14'],
    en: {
        text: 'Mia plays board games. She played 10 games against Tom, and Tom won only 1 of them. She played twice as many games against Eva, and Eva won 75% of them. No game was a draw. How many games did Mia win in total?',
        steps: ['Games Mia won against Tom', 'Games against Eva', '75% of these: games Eva won', 'Games Mia won against Eva', 'All the games Mia won'],
        unit: 'games',
    },
    zh: {
        text: '米娅喜欢下棋。她和汤姆下了10局，汤姆只赢了1局。她和伊娃下的局数是和汤姆的两倍，其中75%是伊娃赢的。没有平局。米娅一共赢了多少局？',
        steps: ['米娅赢汤姆的局数', '和伊娃下的局数', '其中的75%：伊娃赢的局数', '米娅赢伊娃的局数', '米娅一共赢的局数'],
        unit: '局',
    },
    es: {
        text: 'Mia juega a juegos de mesa. Jugó 10 partidas contra Tom, y Tom solo ganó 1. Contra Eva jugó el doble de partidas, y Eva ganó el 75% de ellas. No hubo empates. ¿Cuántas partidas ganó Mia en total?',
        steps: ['Partidas que Mia ganó a Tom', 'Partidas contra Eva', 'El 75% de esas: las que ganó Eva', 'Partidas que Mia ganó a Eva', 'Todas las que ganó Mia'],
        unit: 'partidas',
    },
    hi: {
        text: 'मिया बोर्ड गेम खेलती है। उसने टॉम के साथ 10 खेल खेले और टॉम उनमें से केवल 1 जीता। ईवा के साथ उसने दुगुने खेल खेले और उनमें से 75% ईवा जीती। कोई खेल बराबर नहीं रहा। मिया कुल कितने खेल जीती?',
        steps: ['टॉम के साथ मिया की जीत', 'ईवा के साथ खेल', 'इनका 75%: ईवा की जीत', 'ईवा के साथ मिया की जीत', 'मिया की सारी जीत'],
        unit: 'खेल',
    },
    ro: {
        text: 'Mia joacă jocuri de societate. A jucat 10 partide cu Tom, iar Tom a câștigat doar 1. Cu Eva a jucat de două ori mai multe partide, iar Eva a câștigat 75% din ele. Nu a fost nicio remiză. Câte partide a câștigat Mia în total?',
        steps: ['Partidele câștigate de Mia cu Tom', 'Partidele jucate cu Eva', '75% din ele: câștigate de Eva', 'Partidele câștigate de Mia cu Eva', 'Toate partidele câștigate de Mia'],
        unit: 'partide',
    },
    de: {
        text: 'Mia spielt Brettspiele. Sie hat 10 Spiele gegen Tom gespielt, und Tom hat nur 1 davon gewonnen. Gegen Eva hat sie doppelt so viele Spiele gespielt, und Eva hat 75% davon gewonnen. Kein Spiel ging unentschieden aus. Wie viele Spiele hat Mia insgesamt gewonnen?',
        steps: ['Spiele, die Mia gegen Tom gewonnen hat', 'Spiele gegen Eva', '75% davon: Spiele, die Eva gewonnen hat', 'Spiele, die Mia gegen Eva gewonnen hat', 'Alle Spiele, die Mia gewonnen hat'],
        unit: 'Spiele',
    },
};
